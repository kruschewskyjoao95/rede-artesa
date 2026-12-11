"use client";

import { useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { UFS } from "@/lib/waitlist";

type Status = "inicial" | "enviando" | "sucesso" | "erro";

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("inicial");
  const [mensagem, setMensagem] = useState("");
  const feedbackRef = useRef<HTMLParagraphElement>(null);

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const dados = new FormData(formulario);

    setStatus("enviando");
    setMensagem("");

    try {
      const resposta = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: dados.get("nome"),
          email: dados.get("email"),
          uf: dados.get("uf"),
          consentimento: dados.get("consentimento") === "on",
          site: dados.get("site"),
        }),
      });
      const corpo = await resposta.json().catch(() => ({}));

      if (resposta.ok) {
        formulario.reset();
        setStatus("sucesso");
        setMensagem(
          corpo.mensagem ??
            "Você está na lista de espera. Obrigada por se cadastrar!",
        );
      } else {
        setStatus("erro");
        setMensagem(
          corpo.erro ??
            "Não foi possível enviar agora. Tente de novo em instantes.",
        );
      }
    } catch {
      setStatus("erro");
      setMensagem("Falha na conexão. Verifique a internet e tente de novo.");
    }

    feedbackRef.current?.focus();
  }

  return (
    <div className="form">
      <form onSubmit={enviar} hidden={status === "sucesso"}>
        <div className="field">
          <label htmlFor="nome">Seu nome (opcional)</label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            maxLength={80}
          />
        </div>

        <div className="field">
          <label htmlFor="email">Seu e-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            aria-describedby="email-dica"
          />
          <span className="hint" id="email-dica">
            É por ele que vamos avisar quando o fórum abrir.
          </span>
        </div>

        <div className="field">
          <label htmlFor="uf">Em que estado você mora? (opcional)</label>
          <select id="uf" name="uf" defaultValue="">
            <option value="">Prefiro não dizer</option>
            {UFS.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>
        </div>

        <div className="field checkbox-row">
          <input
            id="consentimento"
            name="consentimento"
            type="checkbox"
            required
            aria-describedby="consentimento-dica"
          />
          <label htmlFor="consentimento">
            Concordo em receber por e-mail avisos sobre o lançamento da{" "}
            {SITE.name}.
          </label>
        </div>
        <p className="hint" id="consentimento-dica">
          Usamos seu e-mail só para isso. Veja como cuidamos dos seus dados no{" "}
          <a href="/privacidade">aviso de privacidade</a>.
        </p>

        {/* Campo isca: fica fora da tela e só é preenchido por robôs. */}
        <div className="campo-isca" aria-hidden="true">
          <label htmlFor="site">Não preencha este campo</label>
          <input
            id="site"
            name="site"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <button
          className="button"
          type="submit"
          disabled={status === "enviando"}
        >
          {status === "enviando" ? "Enviando…" : "Entrar na lista de espera"}
        </button>
      </form>

      <p
        ref={feedbackRef}
        tabIndex={-1}
        className="feedback"
        data-status={status}
        role={status === "erro" ? "alert" : "status"}
      >
        {mensagem}
      </p>
    </div>
  );
}
