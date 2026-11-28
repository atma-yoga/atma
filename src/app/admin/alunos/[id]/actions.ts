"use server";

import { revalidatePath } from "next/cache";

import { getSessao } from "@/lib/auth";
import { cpfValido, soDigitos } from "@/lib/ficha";
import { createAdminClient } from "@/lib/supabase/admin";

export type EstadoFicha = { erro: string } | { sucesso: string } | undefined;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CAMPOS_ENDERECO = [
  "cep",
  "logradouro",
  "numero",
  "complemento",
  "bairro",
  "cidade",
  "uf",
] as const;

function montarEndereco(form: FormData): Record<string, string> | null {
  const endereco: Record<string, string> = {};
  for (const campo of CAMPOS_ENDERECO) {
    const valor = String(form.get(campo) ?? "").trim();
    if (valor) endereco[campo] = campo === "uf" ? valor.toUpperCase() : valor;
  }
  return Object.keys(endereco).length ? endereco : null;
}

const marcados = (form: FormData, campo: string) => [
  ...new Set(
    form
      .getAll(campo)
      .map((v) => String(v).trim())
      .filter(Boolean),
  ),
];

async function ehAdmin() {
  const sessao = await getSessao();
  return Boolean(sessao?.papeis.includes("admin"));
}

/** Salva a ficha inteira do aluno. Só a administração. */
export async function salvarFicha(
  _anterior: EstadoFicha,
  form: FormData,
): Promise<EstadoFicha> {
  if (!(await ehAdmin())) {
    return { erro: "Apenas a administração pode editar a ficha." };
  }

  const id = String(form.get("id") ?? "");
  const nome = String(form.get("nome") ?? "").trim();
  const nomeSocial = String(form.get("nome_social") ?? "").trim();
  const email = String(form.get("email") ?? "")
    .trim()
    .toLowerCase();
  const telefone = String(form.get("telefone") ?? "").trim();
  const cpf = soDigitos(String(form.get("cpf") ?? ""));
  const genero = String(form.get("genero") ?? "").trim();
  const nascimento = String(form.get("nascimento") ?? "").trim();
  const observacoes = String(form.get("observacoes_saude") ?? "").trim();

  if (!id) return { erro: "Aluno não identificado." };
  if (!nome) return { erro: "Informe o nome completo." };
  if (email && !EMAIL.test(email)) return { erro: "E-mail inválido." };
  if (cpf && !cpfValido(cpf)) return { erro: "CPF inválido." };

  const admin = createAdminClient();

  // O CPF é login: se dois alunos tiverem o mesmo, um deles deixa de entrar.
  if (cpf) {
    const { data: outro } = await admin
      .from("profiles")
      .select("id")
      .eq("document_id", cpf)
      .neq("id", id)
      .maybeSingle();

    if (outro) return { erro: "Esse CPF já pertence a outra pessoa." };
  }

  const { error } = await admin
    .from("profiles")
    .update({
      full_name: nome,
      social_name: nomeSocial || null,
      email: email || null,
      phone: telefone || null,
      document_id: cpf || null,
      gender: genero || null,
      birth_date: nascimento || null,
      address: montarEndereco(form),
      health_conditions: marcados(form, "saude"),
      health_notes: observacoes || null,
    })
    .eq("id", id);

  if (error) return { erro: `Não foi possível salvar: ${error.message}` };

  // O e-mail também é login, então precisa mudar no Auth junto — senão a
  // pessoa continuaria entrando pelo antigo e a ficha mostraria outro.
  if (email) {
    await admin.auth.admin.updateUserById(id, { email });
  }

  revalidatePath(`/admin/alunos/${id}`);
  revalidatePath("/admin/pessoas");

  return { sucesso: "Ficha salva." };
}

/**
 * Define a mensalidade desta pessoa.
 *
 * O valor é dela, não da turma: ela pode estar em uma turma ou em três e
 * paga isto uma vez por mês. Vazio significa "ainda não definido" — o aluno
 * deixa de ser cobrado e aparece na lista de pendências do Financeiro.
 *
 * Junto vem o dia do vencimento combinado com ela — dia 5 é a regra da casa,
 * mas aluno pede outro dia, e o estúdio prefere combinar a brigar.
 *
 * Não mexe em cobrança já emitida: o mês fechado fica como foi combinado na
 * época, e o valor novo vale da próxima geração em diante.
 */
export async function definirValor(form: FormData): Promise<void> {
  if (!(await ehAdmin())) return;

  const aluno = String(form.get("aluno") ?? "");
  const bruto = String(form.get("valor") ?? "").trim();
  if (!aluno) return;

  const valor = bruto === "" ? null : Number(bruto.replace(",", "."));
  if (valor !== null && (!Number.isFinite(valor) || valor < 0)) return;

  // Dia do vencimento combinado. Vazio volta à regra da casa, o dia 5. Vai
  // até 28 porque fevereiro existe.
  const diaBruto = String(form.get("dia") ?? "").trim();
  const dia = diaBruto === "" ? null : Number(diaBruto);
  if (dia !== null && (!Number.isInteger(dia) || dia < 1 || dia > 28)) return;

  const admin = createAdminClient();
  await admin
    .from("students")
    .update({ monthly_price: valor, due_day: dia })
    .eq("profile_id", aluno);

  revalidatePath(`/admin/alunos/${aluno}`);
}

/**
 * Registra ou retira a autorização de uso de imagem.
 *
 * Quem se cadastrou pelo link autorizou ali, para concluir. Isto aqui existe
 * para o resto: quem foi cadastrado pela recepção, e quem mudou de ideia —
 * autorização que não se pode retirar não é autorização.
 */
export async function definirUsoDeImagem(form: FormData): Promise<void> {
  if (!(await ehAdmin())) return;

  const aluno = String(form.get("aluno") ?? "");
  const autoriza = form.get("autoriza") === "sim";
  if (!aluno) return;

  const admin = createAdminClient();
  await admin
    .from("profiles")
    .update({
      image_consent: autoriza,
      image_consent_at: new Date().toISOString(),
    })
    .eq("id", aluno);

  revalidatePath(`/admin/alunos/${aluno}`);
}
