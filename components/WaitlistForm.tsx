"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { UFS } from "@/lib/waitlist";

type Status = "inicial" | "enviando" | "sucesso" | "erro";

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("inicial");
  const [mensagem, setMensagem] = useState("");
  const [simulado, setSimulado] = useState(false);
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
        const emSimulado = corpo.simulado === true;
        setSimulado(emSimulado);
        setMensagem(
          emSimulado
            ? "Este é um ambiente de teste: seu e-mail não foi gravado."
            : (corpo.mensagem ??
                "Você está na lista de espera. Obrigada por se cadastrar!"),
        );
      } else {
        setStatus("erro");
        // O aviso de teste só vale para o envio que o simulou.
        setSimulado(false);
        setMensagem(
          corpo.erro ??
            "Não foi possível enviar agora. Tente de novo em instantes.",
        );
      }
    } catch {
      setStatus("erro");
      setSimulado(false);
      setMensagem("Falha na conexão. Verifique a internet e tente de novo.");
    }

    feedbackRef.current?.focus();
  }

  return (
    <div className="caixa">
      <form onSubmit={enviar} hidden={status === "sucesso"}>
        <div className="campo">
          <label htmlFor="nome">Seu nome (opcional)</label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            maxLength={80}
          />
        </div>

        <div className="campo">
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
          <span className="dica" id="email-dica">
            É por ele que vamos avisar quando o fórum abrir.
          </span>
        </div>

        <div className="campo">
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

        <div className="campo caixa-linha">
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
        <p className="dica" id="consentimento-dica">
          Usamos seu e-mail só para isso. Veja como cuidamos dos seus dados no{" "}
          <Link href="/privacidade">aviso de privacidade</Link>.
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
          className="botao"
          type="submit"
          disabled={status === "enviando"}
        >
          {status === "enviando" ? "Enviando…" : "Entrar na lista de espera"}
        </button>
      </form>

      <p
        ref={feedbackRef}
        tabIndex={-1}
        className={simulado ? "feedback aviso" : "feedback"}
        data-status={status}
        role={status === "erro" ? "alert" : "status"}
      >
        {mensagem}
      </p>
    </div>
  );
}
