import type {
  AgendamentoDoAluno,
  AulaNaAgenda,
  ResumoDoAluno,
} from "@/components/paineis/tipos";

/**
 * Dados fictícios só para revisar o layout. Nada aqui toca o banco.
 *
 * O estúdio pratica estilo livre, então quase toda aula vem sem título e
 * aparece como "Yoga". As poucas com título mostram como as exceções ficam.
 */

/**
 * Hoje às HH:MM em horário de Brasília, ou daqui a `dias` dias.
 *
 * O offset é escrito à mão de propósito: em produção isto roda num servidor
 * em UTC, e `setHours` usaria o fuso do servidor — a aula das 19:00 apareceria
 * como 16:00 para o aluno.
 */
function em(dias: number, hora: number, minuto = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);

  const aa = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const HH = String(hora).padStart(2, "0");
  const MM = String(minuto).padStart(2, "0");

  return new Date(`${aa}-${mm}-${dd}T${HH}:${MM}:00-03:00`).toISOString();
}

/* A data de hoje no fuso do estúdio. Fica no alto porque várias fixtures a
   usam, e em JavaScript um `const` não existe antes da linha que o declara. */
const hojeSP = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
}).format(new Date());

export const HOJE_SP = hojeSP;

export const AULAS_DE_HOJE: AulaNaAgenda[] = [
  {
    id: "s1",
    inicio: em(0, 7, 0),
    titulo: "Manhã 07:00",
    professor: "Marina Vieira",
    sala: "Estúdio",
    ocupadas: 14,
    capacidade: 20,
    naEspera: 0,
  },
  {
    id: "s2",
    inicio: em(0, 12, 15),
    titulo: "Manhã 08:30 · ar livre",
    professor: "Marina Vieira",
    sala: "Iate Clube",
    ocupadas: 9,
    capacidade: 12,
    naEspera: 0,
  },
  {
    id: "s3",
    inicio: em(0, 19, 0),
    titulo: "Noite 19:00",
    professor: "Marina Vieira",
    sala: "Estúdio",
    ocupadas: 20,
    capacidade: 20,
    naEspera: 3,
  },
];

export const AULAS_DA_SEMANA: AulaNaAgenda[] = [
  {
    id: "s4",
    inicio: em(1, 7, 0),
    titulo: "Manhã 07:00",
    professor: "Marina Vieira",
    sala: "Estúdio",
    ocupadas: 11,
    capacidade: 20,
    naEspera: 0,
  },
  {
    id: "s5",
    inicio: em(2, 19, 0),
    titulo: "Noite 19:00",
    professor: "Marina Vieira",
    sala: "Iate Clube",
    ocupadas: 12,
    capacidade: 12,
    naEspera: 1,
  },
  {
    id: "s6",
    inicio: em(4, 6, 30),
    titulo: "Manhã 07:00",
    professor: "Marina Vieira",
    sala: "Estúdio",
    ocupadas: 8,
    capacidade: 16,
    naEspera: 0,
  },
];

export const AGENDA_DO_ESTUDIO: AulaNaAgenda[] = [
  ...AULAS_DE_HOJE,
  {
    id: "s7",
    inicio: em(1, 8, 30),
    titulo: null,
    professor: "Rafael Nunes",
    sala: "Iate Clube",
    ocupadas: 6,
    capacidade: 12,
    naEspera: 0,
  },
  ...AULAS_DA_SEMANA.slice(0, 2),
  {
    id: "s8",
    inicio: em(3, 19, 0),
    titulo: null,
    professor: "Rafael Nunes",
    sala: "Estúdio",
    ocupadas: 17,
    capacidade: 20,
    naEspera: 0,
  },
];

export const RESUMO_DO_ALUNO: ResumoDoAluno = {
  plano: "Mensal 3x semana",
  creditosRestantes: 7,
  aulasFeitas: 42,
  planoVenceEm: (() => {
    const d = new Date();
    d.setDate(d.getDate() + 18);
    return d.toISOString().slice(0, 10);
  })(),
};

export const AGENDAMENTOS_DO_ALUNO: AgendamentoDoAluno[] = [
  {
    id: "b1",
    inicio: em(0, 19, 0),
    titulo: null,
    professor: "Marina Vieira",
    status: "booked",
    posicaoNaEspera: null,
  },
  {
    id: "b2",
    inicio: em(2, 19, 0),
    titulo: "Noite 19:00",
    professor: "Marina Vieira",
    status: "waitlisted",
    posicaoNaEspera: 2,
  },
  {
    id: "b3",
    inicio: em(4, 6, 30),
    titulo: null,
    professor: "Rafael Nunes",
    status: "booked",
    posicaoNaEspera: null,
  },
];

export const VAGAS_ABERTAS: AulaNaAgenda[] = AGENDA_DO_ESTUDIO.slice(0, 6);

export const NUMEROS_DO_ADMIN = {
  alunosAtivos: 87,
  faltaram: [
    {
      alunoId: "a1",
      nome: "Helena Costa",
      telefone: "22999990001",
      turma: "Noite 19:00",
      quando: `${HOJE_SP}T22:00:00.000Z`,
    },
    {
      alunoId: "a2",
      nome: "Rodrigo Lima",
      telefone: null,
      turma: "Manhã 07:00",
      quando: `${HOJE_SP}T10:00:00.000Z`,
    },
  ],
  devendo: [
    {
      alunoId: "a3",
      nome: "Marina Alves",
      telefone: "22999990003",
      turma: "Manhã 08:30",
      valor: 220,
      vencimento: `${HOJE_SP.slice(0, 7)}-05`,
      mesReferencia: `${HOJE_SP.slice(0, 7)}-01`,
    },
    {
      alunoId: "a4",
      nome: "Pedro Nunes",
      telefone: "22999990004",
      turma: "Noite 18:00",
      valor: 180,
      vencimento: `${HOJE_SP.slice(0, 7)}-05`,
      mesReferencia: `${HOJE_SP.slice(0, 7)}-01`,
    },
  ],
};

/** Pessoas fictícias para a tela de cadastro da administração. */
export const PESSOAS = {
  professores: [
    {
      id: "t1",
      nome: "Marina Vieira",
      email: "marina@atma.com.br",
      telefone: "(22) 99812-4471",
      ativo: true,
      desde: "2024-03-11",
    },
    {
      id: "t2",
      nome: "Rafael Nunes",
      email: "rafael@atma.com.br",
      telefone: "(22) 99745-2210",
      ativo: true,
      desde: "2025-08-02",
    },
  ],
  alunos: [
    {
      id: "a1",
      nome: "Helena Costa",
      email: "helena@exemplo.com",
      telefone: "(22) 99631-8890",
      ativo: true,
      desde: "2025-11-20",
      plano: "Mensal 3x semana",
    },
    {
      id: "a2",
      nome: "Bruno Almeida",
      email: "bruno@exemplo.com",
      telefone: "(22) 99502-3317",
      ativo: true,
      desde: "2026-01-14",
      plano: "Pacote 10 aulas",
      senhaPadrao: true,
    },
    {
      id: "a3",
      nome: "Sofia Marques",
      email: "sofia@exemplo.com",
      telefone: "(22) 99417-6624",
      ativo: false,
      desde: "2025-05-09",
      plano: null,
    },
  ],
};

/** A grade real do estúdio, em turmas — como a administração a vê. */
const TURMAS_BASE = [
  // `cor` é do local; `corTurma` é da turma e é ela que pinta o bloco.
  { id: "c1", turma: "Manhã 07:00", dias: [1, 3, 5], hora: "07:00", sala: "Estúdio", arLivre: false, cor: "verde", corTurma: "verde", professor: "Marina Vieira", alunos: 9 },
  { id: "c2", turma: "Manhã 08:30", dias: [2, 4], hora: "08:30", sala: "Estúdio", arLivre: false, cor: "verde", corTurma: "mel", professor: "Marina Vieira", alunos: 12 },
  { id: "c3", turma: "Manhã 08:30 · Iate Clube", dias: [3, 5], hora: "08:30", sala: "Iate Clube", arLivre: true, cor: "azul", corTurma: "palha", professor: "Rafael Nunes", alunos: 7 },
  { id: "c4", turma: "Noite 18:00", dias: [1, 3], hora: "18:00", sala: "Estúdio", arLivre: false, cor: "mel", corTurma: "azul", professor: "Rafael Nunes", alunos: 11 },
  { id: "c5", turma: "Noite 19:00", dias: [2, 4], hora: "19:00", sala: "Estúdio", arLivre: false, cor: "verde-profundo", corTurma: "terracota", professor: null, alunos: 4 },
];

/** Um encontro por dia de cada turma — o formato que a grade consome. */
export const ENCONTROS = TURMAS_BASE.flatMap((t) =>
  t.dias.map((weekday) => ({
    meetingId: `${t.id}-${weekday}`,
    turmaId: t.id,
    turma: t.turma,
    weekday,
    hora: t.hora,
    duracao: 60,
    capacidade: 12,
    matriculados: t.alunos,
    sala: t.sala,
    aoArLivre: t.arLivre,
    cor: t.cor,
    corTurma: t.corTurma,
    professor: t.professor,
    ativa: true,
  })),
);

export const TURMAS = TURMAS_BASE.map((t) => ({
  id: t.id,
  nome: t.turma,
  dias: t.dias,
  hora: t.hora,
  sala: t.sala,
  aoArLivre: t.arLivre,
  cor: t.cor,
  corTurma: t.corTurma,
  professor: t.professor,
  matriculados: t.alunos,
  capacidade: 12,
  ativa: true,
}));

export const MENSALIDADE_EXEMPLO = 220;

export const SALAS = [
  { valor: "r1", rotulo: "Estúdio" },
  { valor: "r2", rotulo: "Iate Clube" },
];

export const PROFESSORES_OPCOES = [
  { valor: "t1", rotulo: "Marina Vieira" },
  { valor: "t2", rotulo: "Rafael Nunes" },
];

/** Uma chamada em andamento, para conferir a tela do professor. */
const CHAMADA_BASE = [
  { id: "b1", nome: "Helena Costa", status: "attended" as const, frequencia: 92, presencas: 11, totalRegistrado: 12, condicoes: ["coluna"], observacoes: "Hérnia lombar — evitar flexão profunda." },
  { id: "b2", nome: "Bruno Almeida", status: "attended" as const, frequencia: 75, presencas: 9, totalRegistrado: 12, condicoes: [], observacoes: null },
  { id: "b3", nome: "Carla Ribeiro", status: "no_show" as const, frequencia: 58, presencas: 7, totalRegistrado: 12, condicoes: ["hipertensao"], observacoes: "Evitar inversões longas." },
  { id: "b4", nome: "Diego Farias", status: "booked" as const, frequencia: 100, presencas: 12, totalRegistrado: 12, condicoes: ["joelho"], observacoes: null },
  { id: "b5", nome: "Elisa Monteiro", status: "booked" as const, frequencia: null, presencas: 0, totalRegistrado: 0, condicoes: ["gravidez"], observacoes: "Gestante, 22 semanas." },
];

export const CHAMADA = CHAMADA_BASE.map((a) => ({
  ...a,
  ficha: {
    id: a.id,
    nome: a.nome,
    nomeCompleto: `${a.nome} de Oliveira`,
    condicoes: a.condicoes,
    observacoes: a.observacoes,
    presencas: a.presencas,
    faltas: a.totalRegistrado - a.presencas,
    presencasNoMes: Math.min(a.presencas, 6),
    faltasNoMes: a.totalRegistrado - a.presencas > 0 ? 1 : 0,
  },
}));

/** Cobranças de exemplo para a tela de financeiro. */
const hojeIso = new Date().toISOString().slice(0, 10);
const noMes = (dia: number) =>
  `${hojeIso.slice(0, 7)}-${String(dia).padStart(2, "0")}`;

/** Um dia do mês passado — usado para ter cobranças de fato vencidas. */
const mesPassado = (dia: number) => {
  const d = new Date(`${hojeIso}T12:00:00`);
  d.setMonth(d.getMonth() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
};

export const COBRANCAS = [
  // Vencidas: com botão de aviso.
  { id: "p3", alunoId: "a3", aluno: "Carla Ribeiro", telefone: "(22) 99631-8890", turma: "Noite 19:00", valor: 220, proporcao: 1, mesReferencia: mesPassado(1), vencimento: mesPassado(5), status: "pending" as const, pagoEm: null, forma: null, avisadoEm: null },
  { id: "p4", alunoId: "a4", aluno: "Diego Farias", telefone: "(22) 99502-3317", turma: "Manhã 08:30", valor: 165, proporcao: 0.75, mesReferencia: mesPassado(1), vencimento: mesPassado(5), status: "pending" as const, pagoEm: null, forma: null, avisadoEm: `${hojeIso}T10:00:00Z` },
  { id: "p6", alunoId: "a6", aluno: "Fernando Guedes", telefone: null, turma: "Manhã 07:00", valor: 220, proporcao: 1, mesReferencia: mesPassado(1), vencimento: mesPassado(5), status: "pending" as const, pagoEm: null, forma: null, avisadoEm: null },
  { id: "p5", alunoId: "a5", aluno: "Elisa Monteiro", telefone: null, turma: "Noite 18:00", valor: 55, proporcao: 0.25, mesReferencia: noMes(1), vencimento: noMes(28), status: "pending" as const, pagoEm: null, forma: null, avisadoEm: null },
  { id: "p1", alunoId: "a1", aluno: "Helena Costa", telefone: "(22) 99812-4471", turma: "Manhã 07:00", valor: 220, proporcao: 1, mesReferencia: noMes(1), vencimento: noMes(5), status: "paid" as const, pagoEm: `${noMes(3)}T14:00:00Z`, forma: "pix" as const, avisadoEm: null },
  { id: "p2", alunoId: "a2", aluno: "Bruno Almeida", telefone: "(22) 99745-2210", turma: "Manhã 07:00", valor: 220, proporcao: 1, mesReferencia: noMes(1), vencimento: noMes(5), status: "paid" as const, pagoEm: `${noMes(5)}T09:00:00Z`, forma: "cash" as const, avisadoEm: null },
];

export const HOJE_ISO = hojeIso;

/** Locais de exemplo, com as cores da paleta. */
export const LOCAIS = [
  { nome: "Estúdio", endereco: "Rua Manoel Alves da Costa, 120 · Centro · Armação dos Búzios/RJ", arLivre: false, lugares: 15, cor: "verde" },
  { nome: "Iate Clube", endereco: "Praia dos Ossos · Armação dos Búzios/RJ", arLivre: true, lugares: 25, cor: "azul" },
];

/* --- painel do aluno --- */

export const PROXIMA_AULA = {
  id: "s1",
  inicio: `${hojeSP}T19:00:00-03:00`,
  turma: "Noite 19:00",
  professor: "Marina Vieira",
  sala: "Estúdio",
  cor: "verde",
  aoArLivre: false,
  suspensa: false,
  motivo: null,
};

/** Aulas do mês corrente: passadas com presença, futuras em aberto. */
export const AULAS_DO_MES = (() => {
  const [ano, mes] = hojeSP.split("-").map(Number);
  const diaHoje = Number(hojeSP.slice(8, 10));
  const ultimoDia = new Date(ano, mes, 0).getDate();
  const saida: { data: string; estado: "presente" | "falta" | "futura" | "suspensa" }[] = [];

  for (let d = 1; d <= ultimoDia; d++) {
    const dow = new Date(ano, mes - 1, d).getDay();
    if (![2, 4].includes(dow)) continue; // turma de terça e quinta

    const data = `${ano}-${String(mes).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const estado =
      d > diaHoje ? "futura" : d % 7 === 0 ? "falta" : d % 11 === 0 ? "suspensa" : "presente";
    saida.push({ data, estado: estado as "presente" | "falta" | "futura" | "suspensa" });
  }
  return saida;
})();

export const MESES_DO_ANO = [
  { mes: 0, presencas: 7, faltas: 1 },
  { mes: 1, presencas: 8, faltas: 0 },
  { mes: 2, presencas: 6, faltas: 2 },
  { mes: 3, presencas: 8, faltas: 1 },
  { mes: 4, presencas: 9, faltas: 0 },
  { mes: 5, presencas: 5, faltas: 3 },
  { mes: 6, presencas: 7, faltas: 1 },
  { mes: 7, presencas: 8, faltas: 1 },
  { mes: 8, presencas: 4, faltas: 1 },
];

export const PROXIMAS_DO_ALUNO = [
  { id: "a1", inicio: `${hojeSP}T19:00:00-03:00`, turma: "Noite 19:00", professor: "Marina Vieira", sala: "Estúdio", cor: "verde", suspensa: false },
  { id: "a2", inicio: `${hojeSP}T19:00:00-03:00`.replace(hojeSP, addDias(hojeSP, 2)), turma: "Noite 19:00", professor: "Marina Vieira", sala: "Estúdio", cor: "verde", suspensa: false },
  { id: "a3", inicio: `${hojeSP}T19:00:00-03:00`.replace(hojeSP, addDias(hojeSP, 7)), turma: "Noite 19:00", professor: "Rafael Nunes", sala: "Estúdio", cor: "verde", suspensa: true },
];

function addDias(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + n);
  return new Intl.DateTimeFormat("en-CA").format(d);
}

/* --- relatórios --- */

export const CAIXA = Array.from({ length: 9 }, (_, i) => {
  const d = new Date();
  d.setMonth(i);
  const mes = `${d.getFullYear()}-${String(i + 1).padStart(2, "0")}-01`;
  const previsto = [1980, 2200, 2420, 2640, 2860, 2640, 2860, 3080, 3300][i];
  const recebido = i === 8 ? 2035 : Math.round(previsto * (0.88 + (i % 3) * 0.04));
  return { mes, previsto, recebido, emAberto: previsto - recebido };
});

export const PRESENCA_ALUNOS = [
  { aluno: "Carla Ribeiro", presencas: 14, faltas: 10, percentual: 58 },
  { aluno: "Nuno Cardoso", presencas: 18, faltas: 8, percentual: 69 },
  { aluno: "Bruno Almeida", presencas: 27, faltas: 9, percentual: 75 },
  { aluno: "Gabriela Souza", presencas: 30, faltas: 6, percentual: 83 },
  { aluno: "Helena Costa", presencas: 33, faltas: 3, percentual: 92 },
  { aluno: "Diego Farias", presencas: 24, faltas: 0, percentual: 100 },
];

export const BAIRROS = [
  { rotulo: "Centro", valor: 5 },
  { rotulo: "Geribá", valor: 5 },
  { rotulo: "Manguinhos", valor: 2 },
  { rotulo: "Rasa", valor: 2 },
  { rotulo: "Ferradura", valor: 1 },
];

export const FAIXAS_ETARIAS = [
  { rotulo: "18 a 24", valor: 1 },
  { rotulo: "25 a 34", valor: 4 },
  { rotulo: "35 a 44", valor: 5 },
  { rotulo: "45 a 54", valor: 3 },
  { rotulo: "55 a 64", valor: 2 },
];

export const GENEROS_RELATORIO = [
  { rotulo: "Mulher cis", valor: 7 },
  { rotulo: "Homem cis", valor: 4 },
  { rotulo: "Mulher trans", valor: 1 },
  { rotulo: "Homem trans", valor: 1 },
  { rotulo: "Travesti", valor: 1 },
  { rotulo: "Não-binário", valor: 1 },
];

/** Mensalidades do aluno, para a própria tela dele. */
export const MENSALIDADES_DO_ALUNO = [
  { id: "m1", turma: "Noite 19:00", mes: noMes(1), valor: 220, vencimento: noMes(5), paga: false, vencida: false },
  { id: "m2", turma: "Noite 19:00", mes: mesPassado(1), valor: 220, vencimento: mesPassado(5), paga: false, vencida: true },
  { id: "m3", turma: "Noite 19:00", mes: mesPassado(1), valor: 220, vencimento: mesPassado(5), paga: true, vencida: false },
];
