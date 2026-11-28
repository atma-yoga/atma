-- =============================================================================
-- 0026 — Autorização de uso de imagem
--
-- O estúdio fotografa e filma as aulas, e publica. Até aqui isso acontecia
-- sem registro de quem concordou, o que é um problema do estúdio, não do
-- aluno: na hora em que alguém pedir para tirar uma foto do ar, é preciso
-- saber o que foi autorizado e quando.
--
-- Fica no perfil, não na matrícula: a autorização é da pessoa, vale enquanto
-- ela quiser, e professor também aparece nas fotos.
--
-- A data importa tanto quanto a resposta. Consentimento sem data não
-- demonstra nada — e, se um dia a pessoa mudar de ideia, é o que distingue
-- "nunca autorizou" de "autorizou e depois retirou".
-- =============================================================================

alter table public.profiles
  add column if not exists image_consent boolean,
  add column if not exists image_consent_at timestamptz;

comment on column public.profiles.image_consent is
  'Autoriza o estúdio a usar imagem em fotos, vídeos e redes. Nulo é quem '
  'se cadastrou antes de existir a pergunta — não é o mesmo que "não".';

comment on column public.profiles.image_consent_at is
  'Quando a pessoa respondeu. Vale para os dois lados: autorização e '
  'retirada.';
