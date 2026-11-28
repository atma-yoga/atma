/**
 * Vocabulários da ficha de cadastro e as validações que os acompanham.
 *
 * Os `valor` são gravados no banco (profiles.health_conditions e
 * teachers.specialties). Mexer neles quebra o que já foi cadastrado — para
 * renomear um rótulo, mude só o `rotulo`.
 */

export const SENHA_PADRAO = "atma123";

export type Opcao = { valor: string; rotulo: string; nota?: string };

/** Condições que mudam o que se pode propor numa aula. */
export const CONDICOES_DE_SAUDE: Opcao[] = [
  {
    valor: "coluna",
    rotulo: "Problemas na coluna",
    nota: "hérnia de disco, escoliose e afins",
  },
  { valor: "joelho", rotulo: "Dor ou lesão nos joelhos" },
  { valor: "ombro", rotulo: "Dor ou lesão nos ombros" },
  { valor: "punho", rotulo: "Dor ou lesão nos punhos ou mãos" },
  { valor: "quadril", rotulo: "Dor ou lesão nos quadris" },
  { valor: "tornozelo", rotulo: "Dor ou lesão nos tornozelos ou pés" },
  { valor: "hipertensao", rotulo: "Hipertensão" },
  { valor: "hipotensao", rotulo: "Hipotensão" },
  { valor: "cardiaco", rotulo: "Problemas cardíacos" },
  { valor: "respiratorio", rotulo: "Asma" },
  { valor: "labirintite", rotulo: "Labirintite ou vertigem" },
  { valor: "gravidez", rotulo: "Gestante ou pós-parto" },
  {
    valor: "cirurgia_recente",
    rotulo: "Cirurgias recentes ou com limitações residuais",
  },
  { valor: "nenhuma", rotulo: "Nenhuma das condições acima" },
];

/** A opção que, marcada, desmarca as outras. */
export const CONDICAO_NENHUMA = "nenhuma";

/**
 * Rótulos que saíram da lista.
 *
 * Diabetes e reumatismo deixaram de ser perguntados em 28/11/2026, mas quem
 * marcou antes continua marcado — e a ficha precisa escrever o nome da
 * condição, não o apelido dela no banco.
 */
const CONDICOES_ANTIGAS: Opcao[] = [
  { valor: "diabetes", rotulo: "Diabetes" },
  { valor: "reumatismo", rotulo: "Reumatismo ou artrite" },
];
/** Técnicas em que um professor pode ter formação. */
export const TECNICAS: Opcao[] = [
  { valor: "hatha", rotulo: "Hatha" },
  { valor: "vinyasa", rotulo: "Vinyasa" },
  { valor: "ashtanga", rotulo: "Ashtanga" },
  { valor: "yin", rotulo: "Yin" },
  { valor: "iyengar", rotulo: "Iyengar" },
  { valor: "kundalini", rotulo: "Kundalini" },
  { valor: "restaurativa", rotulo: "Restaurativa" },
  { valor: "pranayama", rotulo: "Pranayama" },
  { valor: "meditacao", rotulo: "Meditação" },
];

const rotulos = (lista: Opcao[]) =>
  new Map(lista.map((o) => [o.valor, o.rotulo]));

const ROTULO_SAUDE = rotulos([...CONDICOES_DE_SAUDE, ...CONDICOES_ANTIGAS]);
const ROTULO_TECNICA = rotulos(TECNICAS);

export const nomeDaCondicao = (v: string) => ROTULO_SAUDE.get(v) ?? v;
export const nomeDaTecnica = (v: string) => ROTULO_TECNICA.get(v) ?? v;

/* ===========================================================================
   Gênero
   =========================================================================== */

/**
 * Identidade de gênero. Sempre opcional, e com saída para quem não quer
 * responder — perguntar sem oferecer "prefiro não dizer" é obrigar.
 *
 * Cis e trans aparecem separados porque o estúdio quer saber quem alcança, e
 * juntar as duas coisas apagaria exatamente a informação procurada. Travesti
 * é identidade própria no Brasil, não sinônimo de mulher trans.
 */
export const GENEROS: Opcao[] = [
  { valor: "mulher_cis", rotulo: "Mulher cis" },
  { valor: "homem_cis", rotulo: "Homem cis" },
  { valor: "mulher_trans", rotulo: "Mulher trans" },
  { valor: "homem_trans", rotulo: "Homem trans" },
  { valor: "travesti", rotulo: "Travesti" },
  { valor: "nao_binario", rotulo: "Não-binário" },
  { valor: "agenero", rotulo: "Agênero" },
  { valor: "outro", rotulo: "Outro" },
  { valor: "prefiro_nao_dizer", rotulo: "Prefiro não dizer" },
];

const ROTULO_GENERO = new Map([
  ...GENEROS.map((g) => [g.valor, g.rotulo] as const),
  ["nao_informado", "Não informado"] as const,
]);

export const nomeDoGenero = (v: string | null) =>
  ROTULO_GENERO.get(v ?? "nao_informado") ?? "Não informado";

/* ===========================================================================
   Cores dos locais
   =========================================================================== */

/**
 * Cores que um local pode receber na agenda.
 *
 * Guardamos o nome, não o hexadecimal: assim ninguém cadastra um roxo que
 * destoe da marca, e ajustar um tom da paleta atualiza todos os locais.
 * Palha e mel entram porque aqui são fundo de filete, não cor de letra — a
 * regra da marca continua valendo para texto.
 */
export const CORES_DE_LOCAL: Opcao[] = [
  { valor: "verde", rotulo: "Verde" },
  { valor: "azul", rotulo: "Azul" },
  { valor: "mel", rotulo: "Mel" },
  { valor: "palha", rotulo: "Palha" },
  { valor: "marrom", rotulo: "Marrom" },
  { valor: "verde-profundo", rotulo: "Verde profundo" },
];

const VARIAVEL: Record<string, string> = {
  verde: "var(--color-verde)",
  azul: "var(--color-azul)",
  mel: "var(--color-mel)",
  palha: "var(--color-palha)",
  marrom: "var(--color-marrom)",
  "verde-profundo": "var(--color-verde-profundo)",
};

/** Nome da cor → variável CSS. Local sem cor cai no verde. */
export const corDoLocal = (nome: string | null | undefined) =>
  VARIAVEL[nome ?? ""] ?? "var(--color-verde)";

/* ===========================================================================
   CPF
   =========================================================================== */

export const soDigitos = (v: string) => v.replace(/\D/g, "");

export function formatarCpf(v: string): string {
  const d = soDigitos(v).slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

/**
 * Confere os dois dígitos verificadores.
 *
 * Vale a pena validar de verdade em vez de só contar 11 dígitos: o CPF é uma
 * das formas de login, então um dígito trocado na recepção vira uma pessoa
 * que não consegue entrar e ninguém entende por quê.
 */
export function cpfValido(entrada: string): boolean {
  const cpf = soDigitos(entrada);

  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false; // 111.111.111-11 e afins

  const digito = (ate: number) => {
    let soma = 0;
    for (let i = 0; i < ate; i++) {
      soma += Number(cpf[i]) * (ate + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return digito(9) === Number(cpf[9]) && digito(10) === Number(cpf[10]);
}

/* ===========================================================================
   CEP
   =========================================================================== */

export const formatarCep = (v: string) => {
  const d = soDigitos(v).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};

export type EnderecoDoCep = {
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
};

/**
 * Consulta o ViaCEP. Devolve null em qualquer problema — CEP inexistente,
 * serviço fora do ar, sem internet — porque o cadastro precisa continuar
 * possível na mão quando a consulta falha.
 */
export async function buscarCep(cep: string): Promise<EnderecoDoCep | null> {
  const d = soDigitos(cep);
  if (d.length !== 8) return null;

  try {
    const r = await fetch(`https://viacep.com.br/ws/${d}/json/`);
    if (!r.ok) return null;

    const j = await r.json();
    if (j.erro) return null;

    return {
      logradouro: j.logradouro ?? "",
      bairro: j.bairro ?? "",
      cidade: j.localidade ?? "",
      uf: j.uf ?? "",
    };
  } catch {
    return null;
  }
}

/* --- cor da turma ------------------------------------------------------ */

/**
 * A cor é da TURMA, não do local.
 *
 * Quando vinha do local, quatro das cinco turmas do estúdio ficavam com a
 * mesma cor — porque quase toda aula é no Estúdio — e a grade virava uma
 * coluna de blocos iguais. Cada turma escolhe a sua, e ela aparece no fundo
 * do bloco inteiro, não só num filete.
 */
export const CORES_DE_TURMA: Opcao[] = [
  { valor: "verde", rotulo: "Verde" },
  { valor: "azul", rotulo: "Azul" },
  { valor: "mel", rotulo: "Mel" },
  { valor: "terracota", rotulo: "Terracota" },
  { valor: "palha", rotulo: "Palha" },
];

const FUNDO_DA_TURMA: Record<string, string> = {
  verde: "var(--color-turma-verde)",
  azul: "var(--color-turma-azul)",
  mel: "var(--color-turma-mel)",
  terracota: "var(--color-turma-terracota)",
  palha: "var(--color-turma-palha)",
};

const RISCO_DA_TURMA: Record<string, string> = {
  verde: "var(--color-verde)",
  azul: "var(--color-azul)",
  mel: "var(--color-mel)",
  terracota: "var(--color-terracota)",
  palha: "var(--color-mel)",
};

/**
 * O fundo do bloco. Turma sem cor fica com o cartão normal — melhor nenhum
 * tom do que um tom que finge ser escolha de alguém.
 */
export const fundoDaTurma = (nome: string | null | undefined) =>
  FUNDO_DA_TURMA[nome ?? ""] ?? undefined;

/**
 * A listra lateral, na cor cheia.
 *
 * É ela que separa mel de palha: como fundo os dois são creme e ficam a
 * ΔE 5 um do outro, no limite do perceptível. Puros, se distinguem de
 * longe. Palha empresta o mel, que é a sua versão saturada.
 */
export const riscoDaTurma = (nome: string | null | undefined) =>
  RISCO_DA_TURMA[nome ?? ""] ?? "var(--color-border-strong)";
