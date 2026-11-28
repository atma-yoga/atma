"use client";

import { useState } from "react";

import type { Opcao } from "@/lib/ficha";

/**
 * Grupo de caixas de marcar. Todas usam o mesmo `name`, então o FormData
 * devolve um array com os valores marcados via `getAll(name)`.
 */
export function Caixas({
  name,
  opcoes,
  marcados = [],
  colunas = 2,
  exclusiva,
}: {
  name: string;
  opcoes: Opcao[];
  marcados?: string[];
  colunas?: 1 | 2 | 3;
  /**
   * Opção que não convive com as outras — "nenhuma das condições acima".
   * Marcá-la limpa o resto, e marcar qualquer outra a limpa. Sem isso a
   * ficha chega dizendo "nenhuma condição" ao lado de três condições, e o
   * professor não sabe em qual acreditar.
   */
  exclusiva?: string;
}) {
  const [escolhidas, setEscolhidas] = useState<string[]>(marcados);

  function alternar(valor: string, marcado: boolean) {
    setEscolhidas((atual) => {
      if (!marcado) return atual.filter((v) => v !== valor);
      if (valor === exclusiva) return [valor];
      return [...atual.filter((v) => v !== exclusiva), valor];
    });
  }

  // Colunas de verdade, não grade.
  //
  // A grade preenche linha a linha — primeiro item à esquerda, segundo à
  // direita, terceiro de volta à esquerda — e isso espalha itens irmãos
  // pelos dois lados. Com `columns` a lista desce até o pé da coluna da
  // esquerda antes de começar a da direita, então "dor ou lesão nos
  // joelhos, ombros, punhos, quadris e tornozelos" fica junto, na ordem em
  // que o estúdio pensa nelas.
  const grade =
    colunas === 3 ? "sm:columns-3" : colunas === 2 ? "sm:columns-2" : "";

  return (
    <div className={`gap-x-4 ${grade}`}>
      {opcoes.map((o) => (
        <label
          key={o.valor}
          // `break-inside-avoid` impede a coluna de partir uma opção no meio,
          // deixando o rótulo num lado e a nota no outro.
          className="flex cursor-pointer break-inside-avoid items-start gap-2 pb-2 text-sm"
        >
          <input
            type="checkbox"
            name={name}
            value={o.valor}
            checked={escolhidas.includes(o.valor)}
            onChange={(e) => alternar(o.valor, e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-[var(--color-verde)]"
          />
          <span>
            {o.rotulo}
            {o.nota ? (
              <span className="block text-xs text-[var(--color-muted)]">
                {o.nota}
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </div>
  );
}
