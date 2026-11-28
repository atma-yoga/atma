-- =============================================================================
-- 0024 — A mensalidade é do aluno, não da turma
--
-- Até aqui o preço morava na turma: matricular alguém já emitia a cobrança,
-- com o valor da turma, e quem estava em duas turmas recebia duas cobranças.
-- Havia ainda um "valor combinado" por matrícula, para os casos fora da
-- tabela.
--
-- O estúdio cobra de outro jeito: o valor é da PESSOA. Quem faz três vezes
-- por semana paga R$ 300, esteja isso em uma turma ou espalhado em três, e
-- quem fez um acordo paga o que foi acordado. A administração escreve esse
-- valor na ficha do aluno, e é dele que sai a cobrança.
--
-- Decidido com o estúdio em 28/11/2026:
--   • um valor por aluno, independente de quantas turmas ele faz;
--   • o preço sai da turma de vez;
--   • o primeiro mês continua proporcional ao quarto de entrada — mas o
--     valor gerado passa a ser editável, caso a caso.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. O valor, na pessoa
-- -----------------------------------------------------------------------------

alter table public.students
  add column if not exists monthly_price numeric(10,2)
  check (monthly_price is null or monthly_price >= 0);

comment on column public.students.monthly_price is
  'Mensalidade desta pessoa, escrita pela administração. Nula significa que '
  'ainda não foi definida: o aluno não é cobrado e aparece na lista de '
  'pendências do Financeiro, para ninguém treinar de graça por esquecimento.';

-- -----------------------------------------------------------------------------
-- 2. A cobrança deixa de nascer da matrícula
--
-- O gatilho emitia a cobrança no instante em que alguém entrava na turma.
-- Com o valor na pessoa isso deixa de fazer sentido: a mesma pessoa pode
-- entrar em três turmas no mesmo dia e deve uma mensalidade só.
-- -----------------------------------------------------------------------------

drop trigger if exists class_enrollments_cobranca on public.class_enrollments;
drop function if exists public.cobrar_ao_matricular();

-- -----------------------------------------------------------------------------
-- 3. Uma cobrança por aluno por mês
-- -----------------------------------------------------------------------------

drop index if exists public.payments_mensalidade_uniq;

-- O índice antigo permitia uma linha por (aluno, turma, mês). Agora a turma
-- não entra: uma por aluno e mês, e pronto.
create unique index if not exists payments_uma_por_aluno_no_mes
  on public.payments (student_id, reference_month)
  where reference_month is not null;

alter table public.classes drop column if exists monthly_price;
alter table public.class_enrollments drop column if exists custom_price;

-- -----------------------------------------------------------------------------
-- 4. Gerar as mensalidades do mês
-- -----------------------------------------------------------------------------

/**
 * Emite a mensalidade do mês para cada aluno ativo que tenha valor definido.
 *
 * Idempotente: rodar de novo não duplica nada, graças ao índice acima — e
 * não mexe em cobrança já emitida, inclusive naquelas cujo valor a
 * administração ajustou à mão.
 *
 * O primeiro mês é proporcional ao quarto em que a pessoa entrou. "Entrou" é
 * a data da matrícula mais antiga que ela tem; quem ainda não está em turma
 * nenhuma não é cobrado, porque não começou a treinar.
 */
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
    -- Sem matrícula não há cobrança: a pessoa está cadastrada mas ainda não
    -- entrou em turma nenhuma.
    if a.desde is null then
      continue;
    end if;

    entrada := (a.desde at time zone 'America/Sao_Paulo')::date;

    if entrada <= primeiro_dia then
      fracao := 1.00;
      entrada := primeiro_dia;
    elsif date_trunc('month', entrada)::date > primeiro_dia then
      continue; -- começou depois do mês que se está cobrando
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
      public.vencimento_da_mensalidade(primeiro_dia, entrada),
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
-- 5. A lista do Financeiro
--
-- A cobrança não pertence mais a uma turma, então `turma` deixa de ser uma
-- coluna da cobrança e passa a ser o que a pessoa faz — as turmas dela hoje,
-- juntas numa linha, só para a administração saber de quem está falando.
-- -----------------------------------------------------------------------------

drop view if exists public.v_mensalidades;

create view public.v_mensalidades
with (security_invoker = true) as
select
  pay.id,
  pay.student_id,
  coalesce(p.social_name, p.full_name) as aluno,
  p.full_name,
  p.phone,
  p.document_id                        as cpf,
  s.monthly_price                      as mensalidade,
  (select string_agg(c.name, ', ' order by c.name)
     from public.class_enrollments e
     join public.classes c on c.id = e.class_id
    where e.student_id = pay.student_id and e.is_active) as turmas,
  pay.reference_month,
  pay.proportion,
  pay.amount,
  pay.status,
  pay.due_date,
  pay.paid_at,
  pay.reminded_at,
  pay.method,
  pay.notes
from public.payments pay
join public.profiles p on p.id = pay.student_id
left join public.students s on s.profile_id = pay.student_id;

comment on view public.v_mensalidades is
  'As cobranças, com o nome de quem deve e as turmas que a pessoa faz. O '
  'valor é o da cobrança, que pode ter sido ajustado à mão e por isso nem '
  'sempre bate com a mensalidade da ficha.';
