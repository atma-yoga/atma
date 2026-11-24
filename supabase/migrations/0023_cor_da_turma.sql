-- =============================================================================
-- 0023 — Cor da turma
--
-- A grade pintava cada bloco com a cor do LOCAL. Como quase toda aula do
-- estúdio é no Estúdio, quatro das cinco turmas saíam na mesma cor, e a
-- única diferença entre elas era um filete de 3px na lateral — que, nas
-- palavras do estúdio, "some".
--
-- A cor passa a ser da turma. Cada uma escolhe a sua, e ela pinta o bloco
-- inteiro: o fundo num tom suave e a lateral na cor cheia.
--
-- Os cinco tons foram medidos, não escolhidos no olho: cada um deixa o texto
-- miúdo em 5:1 (o mínimo para ler é 4,5) e se separa dos outros por ΔE 5 ou
-- mais. Mel e palha são o par mais próximo, porque os dois são creme — por
-- isso a lateral fica na cor cheia, onde eles se distinguem de longe.
-- =============================================================================

alter table public.classes
  add column if not exists color text;

alter table public.classes
  drop constraint if exists classes_color_check;

alter table public.classes
  add constraint classes_color_check
  check (color is null or color in
    ('verde', 'azul', 'mel', 'terracota', 'palha'));

comment on column public.classes.color is
  'Tom do bloco da turma na grade. Nulo deixa o cartão sem tom — melhor '
  'nenhuma cor do que uma que ninguém escolheu.';

-- Dá uma cor a cada turma que está na grade, sem repetir, na ordem em que
-- elas aparecem na semana. Só onde ainda não há cor: escolha de gente não
-- se sobrescreve.
with ordenadas as (
  select c.id,
         row_number() over (
           order by min(cm.weekday), min(cm.start_time), c.name
         ) - 1 as pos
  from public.classes c
  left join public.class_meetings cm on cm.class_id = c.id
  where c.is_active and c.color is null
  group by c.id, c.name
)
update public.classes c
   set color = (array['verde','azul','mel','terracota','palha'])[(o.pos % 5) + 1]
  from ordenadas o
 where o.id = c.id;

-- A grade precisa entregar a cor da turma junto. `cor` continua sendo a do
-- local, que ainda serve para dizer onde a aula acontece; `cor_turma` é a
-- nova, e é ela que pinta o bloco.
create or replace view public.v_grade_semanal
with (security_invoker = true) as
select
  cm.id            as meeting_id,
  c.id             as class_id,
  c.name           as turma,
  cm.weekday,
  cm.start_time,
  cm.duration_min,
  c.capacity,
  c.is_active,
  r.name           as sala,
  r.is_outdoor,
  r.color          as cor,
  c.teacher_id,
  p.full_name      as professor,
  coalesce(p.social_name, p.full_name) as professor_chamado,
  (select count(*) from public.class_enrollments e
    where e.class_id = c.id and e.is_active) as matriculados,
  c.color          as cor_turma
from public.class_meetings cm
join public.classes c on c.id = cm.class_id
left join public.rooms r on r.id = c.room_id
left join public.profiles p on p.id = c.teacher_id;
