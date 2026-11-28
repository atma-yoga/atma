-- =============================================================================
-- 0025 — Proporção mês a mês, e vencimento combinado
--
-- Duas coisas que o estúdio pediu depois de usar a cobrança por aluno:
--
-- 1. O proporcional não serve só para o mês de entrada. Serve para o mês de
--    férias, para quem viajou, para o mês em que a pessoa trocou de
--    frequência no meio. A administração precisa poder dizer, em QUALQUER
--    mensalidade — a deste mês ou a de um mês à frente —, que aquela vale um
--    quarto, metade ou três quartos. E isso não pode encostar no valor que a
--    pessoa paga todo mês.
--
-- 2. O vencimento é dia 5, mas aluno pede outro dia. Quem recebe no dia 20
--    não consegue pagar no 5, e o estúdio prefere combinar a brigar.
--
-- A proporção já existia em `payments.proportion` desde 0010, calculada só na
-- entrada. Aqui ela ganha quem a mude depois. O vencimento ganha um dia
-- próprio por aluno, com o dia 5 continuando a valer para quem não combinou
-- nada.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. O dia de vencimento de cada aluno
-- -----------------------------------------------------------------------------

alter table public.students
  add column if not exists due_day smallint
  check (due_day is null or (due_day >= 1 and due_day <= 28));

comment on column public.students.due_day is
  'Dia do vencimento combinado com esta pessoa. Nulo significa o dia 5, que '
  'é a regra da casa. Vai só até 28 para existir em fevereiro.';

/**
 * Vencimento de uma mensalidade.
 *
 * Dia 5, ou o dia que a pessoa combinou. Quem se matricula depois dessa data
 * não começa devendo: a primeira cobrança ganha cinco dias a partir da
 * entrada.
 */
create or replace function public.vencimento_da_mensalidade(
  mes date, entrada date, dia smallint default 5
) returns date
language sql
immutable
as $$
  select greatest(
    date_trunc('month', mes)::date + (coalesce(dia, 5) - 1),
    case when entrada > date_trunc('month', mes)::date + (coalesce(dia, 5) - 1)
         then entrada + 5
         else date_trunc('month', mes)::date + (coalesce(dia, 5) - 1)
    end
  );
$$;

-- -----------------------------------------------------------------------------
-- 2. A geração passa a respeitar o dia combinado
-- -----------------------------------------------------------------------------

create or replace function public.gerar_mensalidades(mes date default current_date)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  primeiro_dia date := date_trunc('month', mes)::date;
  criadas      integer := 0;
  a            record;
  entrada      date;
  fracao       numeric;
begin
  if not public.is_admin() then
    raise exception 'apenas admin pode gerar mensalidades';
  end if;

  for a in
    select s.profile_id,
           s.monthly_price,
           s.due_day,
           coalesce(p.social_name, p.full_name) as nome,
           (select min(e.enrolled_at)
              from public.class_enrollments e
             where e.student_id = s.profile_id and e.is_active) as desde
    from public.students s
    join public.profiles p on p.id = s.profile_id
    where s.is_active
      and s.monthly_price is not null
      and s.monthly_price > 0
  loop
    if a.desde is null then
      continue;
    end if;

    entrada := (a.desde at time zone 'America/Sao_Paulo')::date;

    if entrada <= primeiro_dia then
      fracao := 1.00;
      entrada := primeiro_dia;
    elsif date_trunc('month', entrada)::date > primeiro_dia then
      continue;
    else
      fracao := public.fracao_do_mes(entrada);
    end if;

    insert into public.payments (
      student_id, reference_month, proportion,
      amount, due_date, status, notes
    )
    values (
      a.profile_id, primeiro_dia, fracao,
      round(a.monthly_price * fracao, 2),
      public.vencimento_da_mensalidade(primeiro_dia, entrada, a.due_day),
      'pending',
      'Mensalidade ' || to_char(primeiro_dia, 'MM/YYYY') ||
        case when fracao < 1
             then ' · ' || round(fracao * 100) || '% do mês'
             else '' end
    )
    on conflict do nothing;

    if found then
      criadas := criadas + 1;
    end if;
  end loop;

  return criadas;
end;
$$;

-- -----------------------------------------------------------------------------
-- 3. Mudar a proporção de uma mensalidade
-- -----------------------------------------------------------------------------

/**
 * Põe uma mensalidade em meio mês, um quarto, três quartos — ou de volta ao
 * mês inteiro.
 *
 * Recalcula o valor a partir da mensalidade que a pessoa paga hoje, e não a
 * partir do valor que está na linha: duas chamadas seguidas não encolhem a
 * cobrança duas vezes.
 *
 * Mexe só naquele mês. A mensalidade da ficha fica onde está — é isso que
 * permite dar férias em janeiro sem rebaixar o que a pessoa paga o ano todo.
 *
 * Cobrança paga não muda: aquele mês fechou como foi recebido.
 */
create or replace function public.ajustar_proporcao(
  cobranca uuid, fracao numeric
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  preco numeric;
  mes   date;
begin
  if not public.is_admin() then
    raise exception 'apenas a administração ajusta mensalidade';
  end if;

  if fracao is null or fracao <= 0 or fracao > 1 then
    raise exception 'a proporção precisa ficar entre 0 e 1';
  end if;

  select s.monthly_price, p.reference_month
    into preco, mes
  from public.payments p
  join public.students s on s.profile_id = p.student_id
  where p.id = cobranca and p.status <> 'paid';

  if not found then
    raise exception 'cobrança não encontrada, ou já paga';
  end if;

  if preco is null or preco <= 0 then
    raise exception 'este aluno ainda não tem mensalidade definida';
  end if;

  update public.payments
     set proportion = fracao,
         amount = round(preco * fracao, 2),
         notes = 'Mensalidade ' || to_char(mes, 'MM/YYYY') ||
                 case when fracao < 1
                      then ' · ' || round(fracao * 100) || '% do mês'
                      else '' end
   where id = cobranca;
end;
$$;

comment on function public.ajustar_proporcao is
  'Deixa uma mensalidade valer uma fração do mês — entrada, férias, viagem. '
  'Recalcula sobre a mensalidade da ficha e não altera a ficha.';

-- A versão de dois argumentos ficou para trás quando o dia virou parâmetro.
-- Postgres guarda as duas como sobrecargas, e nada mais chama a antiga —
-- deixá-la só rende confusão, e o gerador de tipos produz duas entradas com
-- o mesmo nome.
drop function if exists public.vencimento_da_mensalidade(date, date);
