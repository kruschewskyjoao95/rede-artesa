"use client";

import { useState } from "react";

/**
 * O campo de resposta existe de verdade: a artesã escreve e vê o que
 * acontece. Como o fórum ainda não abriu, o envio mostra um aviso honesto
 * em vez de fingir que a resposta foi gravada.
 */
export default function CampoResposta() {
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setAviso(
      "Resposta escrita, mas ainda não guardada: o fórum abre em breve. " +
        "Seu texto continua aqui se você quiser copiar e colar depois.",
    );
  }

  return (
    <section className="caixa" aria-labelledby="titulo-resposta">
      <h2 id="titulo-resposta">Sua resposta</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label htmlFor="resposta">Conte como você faz</label>
          <textarea
            id="resposta"
            name="resposta"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            placeholder="Sem pressa. Conte como você faz no seu dia a dia."
            maxLength={2000}
            required
          />
          <span className="dica">
            Não precisa ser bonito, precisa servir para a pessoa que pergunta.
          </span>
        </div>
        <button className="botao" type="submit">
          Publicar resposta
        </button>
      </form>
      {aviso ? (
        <p className="feedback" role="status">
          {aviso}
        </p>
      ) : null}
    </section>
  );
}
