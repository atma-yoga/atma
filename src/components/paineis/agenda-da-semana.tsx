import type { EncontroNaGrade } from "@/components/paineis/grade-semanal";
import { fundoDaTurma, riscoDaTurma } from "@/lib/ficha";

const NOMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const CURTOS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

const FUSO = "America/Sao_Paulo";

/** Altura de um minuto, em pixels. Uma aula de 60 min fica com 69px. */
const PX_POR_MINUTO = 1.15;

/**
 * Data de hoje no fuso do estúdio.
 *
 * Em produção o servidor roda em UTC: depois das 21h de Brasília ele já
 * virou o dia, e "hoje" apareceria destacado na coluna errada.
 */
function hojeEmSaoPaulo(): Date {
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return new Date(`${iso}T12:00:00`);
}

/** Os sete dias da semana corrente, de segunda a domingo. */
function semanaDe(referencia: Date): Date[] {
  const segunda = new Date(referencia);
  const dow = segunda.getDay();
  segunda.setDate(segunda.getDate() - (dow === 0 ? 6 : dow - 1));

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(segunda);
    d.setDate(segunda.getDate() + i);
    return d;
  });
}

const emMinutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + (m || 0);
};

type Posicionado = EncontroNaGrade & {
  /** Fatia horizontal da coluna, para aulas que acontecem ao mesmo tempo. */
  coluna: number;
  colunas: number;
};

/**
 * Acomoda lado a lado as aulas que se sobrepõem no mesmo dia.
 *
 * Duas turmas no mesmo horário ocupariam o mesmo retângulo e uma esconderia
 * a outra. Elas são agrupadas por sobreposição, e cada grupo divide a
 * largura da coluna — como num calendário de verdade.
 */
function acomodar(doDia: EncontroNaGrade[]): Posicionado[] {
  const ordenadas = [...doDia].sort(
    (a, b) => emMinutos(a.hora) - emMinutos(b.hora),
  );

  const saida: Posicionado[] = [];
  let grupo: EncontroNaGrade[] = [];
  let fimDoGrupo = -1;

  const fechar = () => {
    // Dentro do grupo, cada aula vai para a primeira faixa livre.
    const faixas: number[] = [];
    const comFaixa = grupo.map((e) => {
      const inicio = emMinutos(e.hora);
      let faixa = faixas.findIndex((fim) => fim <= inicio);
      if (faixa === -1) faixa = faixas.length;
      faixas[faixa] = inicio + e.duracao;
      return { ...e, coluna: faixa };
    });

    for (const e of comFaixa) saida.push({ ...e, colunas: faixas.length });

    grupo = [];
    fimDoGrupo = -1;
  };

  for (const e of ordenadas) {
    const inicio = emMinutos(e.hora);
    if (grupo.length && inicio >= fimDoGrupo) fechar();

    grupo.push(e);
    fimDoGrupo = Math.max(fimDoGrupo, inicio + e.duracao);
  }
  if (grupo.length) fechar();

  return saida;
}

/**
 * A semana do estúdio, no relógio.
 *
 * Antes era uma pilha de cartões por dia, em ordem de horário — dava para
 * ler, mas não para ver: a aula das 7h e a das 19h ficavam à mesma distância
 * uma da outra, e o vazio da tarde não existia na tela. Aqui cada aula ocupa
 * o seu lugar na hora do dia, e a semana se entende de relance.
 *
 * Não depende de aulas terem sido geradas: a grade é o que se repete, e é o
 * que a administração precisa ver ao abrir o sistema.
 */
export function AgendaDaSemana({
  encontros,
  titulo = "Esta semana",
}: {
  encontros: EncontroNaGrade[];
  titulo?: string;
}) {
  const hoje = hojeEmSaoPaulo();
  const semana = semanaDe(hoje);

  const temFimDeSemana = encontros.some(
    (e) => e.weekday === 0 || e.weekday === 6,
  );
  const dias = temFimDeSemana ? semana : semana.slice(0, 5);

  const primeiro = dias[0];
  const ultimo = dias[dias.length - 1];
  const intervalo =
    primeiro.getMonth() === ultimo.getMonth()
      ? `${primeiro.getDate()} a ${ultimo.getDate()} de ${MESES[ultimo.getMonth()]}`
      : `${primeiro.getDate()} de ${MESES[primeiro.getMonth()]} a ${ultimo.getDate()} de ${MESES[ultimo.getMonth()]}`;

  const visiveis = encontros.filter((e) =>
    dias.some((d) => d.getDay() === e.weekday),
  );
  const totalAulas = visiveis.length;

  // A faixa de horas vem das aulas: um estúdio que abre às 7h não precisa
  // olhar para a madrugada toda vez que abre o sistema.
  const inicios = visiveis.map((e) => emMinutos(e.hora));
  const fins = visiveis.map((e) => emMinutos(e.hora) + e.duracao);
  const primeiraHora = inicios.length ? Math.floor(Math.min(...inicios) / 60) : 7;
  const ultimaHora = fins.length ? Math.ceil(Math.max(...fins) / 60) : 20;

  const inicioEmMinutos = primeiraHora * 60;
  const alturaTotal = (ultimaHora - primeiraHora) * 60 * PX_POR_MINUTO;
  const horas = Array.from(
    { length: ultimaHora - primeiraHora + 1 },
    (_, i) => primeiraHora + i,
  );

  const colunas = `3rem repeat(${dias.length}, minmax(0, 1fr))`;

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
          {titulo}
        </h2>
        <span className="text-xs text-[var(--color-muted)]">
          {intervalo} · {totalAulas} {totalAulas === 1 ? "aula" : "aulas"}
        </span>
      </div>

      {/* Rola de lado no celular: espremer cinco dias numa tela de telefone
          deixaria as colunas estreitas demais para o nome da turma. */}
      <div className="-mx-6 overflow-x-auto px-6 pb-1">
        <div className="min-w-[44rem]">
          <div className="grid gap-px" style={{ gridTemplateColumns: colunas }}>
            <span />
            {dias.map((data) => {
              const ehHoje = data.toDateString() === hoje.toDateString();
              return (
                <div
                  key={data.toISOString()}
                  className={`mb-2 flex items-baseline gap-1.5 border-b pb-1.5 ${
                    ehHoje
                      ? "border-[var(--color-mel)]"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  <span
                    className={`text-xs uppercase tracking-[0.1em] ${
                      ehHoje
                        ? "text-[var(--color-foreground)]"
                        : "text-[var(--color-muted)]"
                    }`}
                  >
                    <span className="hidden lg:inline">{NOMES[data.getDay()]}</span>
                    <span className="lg:hidden">{CURTOS[data.getDay()]}</span>
                  </span>
                  <span
                    className={`text-xs tabular-nums ${
                      ehHoje
                        ? "font-medium text-[var(--color-foreground)]"
                        : "text-[var(--color-subtle)]"
                    }`}
                  >
                    {data.getDate()}
                    {ehHoje ? " · hoje" : ""}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            className="relative grid gap-px"
            style={{ gridTemplateColumns: colunas, height: alturaTotal }}
          >
            {/* As linhas de hora, atrás de tudo. */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {horas.map((h) => (
                <div
                  key={h}
                  className="absolute inset-x-0 border-t border-[var(--color-border)]"
                  style={{ top: (h - primeiraHora) * 60 * PX_POR_MINUTO }}
                />
              ))}
            </div>

            <div className="relative">
              {horas.slice(0, -1).map((h) => (
                <span
                  key={h}
                  className="absolute right-0 -translate-y-1/2 pr-2 text-right text-[11px] tabular-nums text-[var(--color-subtle)]"
                  style={{ top: (h - primeiraHora) * 60 * PX_POR_MINUTO + 1 }}
                >
                  {String(h).padStart(2, "0")}h
                </span>
              ))}
            </div>

            {dias.map((data) => {
              const ehHoje = data.toDateString() === hoje.toDateString();
              const doDia = acomodar(
                visiveis.filter((e) => e.weekday === data.getDay()),
              );

              return (
                <div
                  key={data.toISOString()}
                  className={`relative ${
                    ehHoje ? "bg-[var(--color-surface-sunken)]" : ""
                  }`}
                >
                  {doDia.map((e) => {
                    const topo =
                      (emMinutos(e.hora) - inicioEmMinutos) * PX_POR_MINUTO;
                    const altura = e.duracao * PX_POR_MINUTO;
                    const largura = 100 / e.colunas;
                    const lotada = e.matriculados >= e.capacidade;

                    return (
                      <div
                        key={e.meetingId}
                        className={`absolute overflow-hidden rounded-[var(--radius-md)] px-2 py-1.5 ${
                          e.ativa ? "" : "opacity-50"
                        }`}
                        style={{
                          top: topo,
                          height: altura - 2,
                          left: `calc(${e.coluna * largura}% + 1px)`,
                          width: `calc(${largura}% - 3px)`,
                          background: fundoDaTurma(e.corTurma),
                          borderLeft: `3px solid ${riscoDaTurma(e.corTurma)}`,
                        }}
                      >
                        <p className="truncate text-[11px] tabular-nums text-[var(--color-muted)]">
                          {e.hora}
                          {e.aoArLivre ? " · ar livre" : ""}
                        </p>
                        <p className="truncate text-xs leading-tight">{e.turma}</p>

                        {/* A terceira linha só cabe em aula longa o bastante. */}
                        {altura >= 56 ? (
                          <p className="mt-0.5 truncate text-[11px] text-[var(--color-muted)]">
                            {e.professor ?? "sem professor"} ·{" "}
                            <span
                              className="tabular-nums"
                              style={
                                lotada
                                  ? { color: "var(--color-azul-texto)" }
                                  : undefined
                              }
                            >
                              {e.matriculados}/{e.capacidade}
                            </span>
                          </p>
                        ) : null}
                      </div>
                    );
                  })}

                  {!doDia.length ? (
                    <p className="absolute inset-x-1 top-2 text-center text-[11px] text-[var(--color-subtle)]">
                      sem aula
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
