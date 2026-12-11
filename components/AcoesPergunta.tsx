"use client";

import { useState } from "react";

/**
 * Curtir, seguir e denunciar chegam com o fórum. Enquanto isso, o botão
 * diz a verdade em vez de fingir que gravou alguma coisa.
 */
export default function AcoesPergunta() {
  const [aviso, setAviso] = useState("");

  return (
    <>
      <div className="acoes">
        {["Curtir", "Seguir", "Denunciar"].map((acao) => (
          <button
            className="botao--discreto"
            type="button"
            key={acao}
            onClick={() =>
              setAviso(
                `${acao} abre com o fórum. Por enquanto nada é gravado aqui.`,
              )
            }
          >
            {acao}
          </button>
        ))}
      </div>
      {aviso ? (
        <p className="feedback" role="status">
          {aviso}
        </p>
      ) : null}
    </>
  );
}
