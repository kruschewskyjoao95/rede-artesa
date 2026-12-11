import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AcoesPergunta from "@/components/AcoesPergunta";
import CampoResposta from "@/components/CampoResposta";
import { acharPergunta, PERGUNTAS } from "@/lib/perguntas";

export function generateStaticParams() {
  return PERGUNTAS.map((pergunta) => ({ slug: pergunta.slug }));
}

// A página inteira depende do slug, então ela bloqueia: o App Shell não pode
// ser reaproveitado entre links sem perder o parâmetro.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pergunta = acharPergunta(slug);

  return {
    title: pergunta ? pergunta.titulo : "Pergunta",
    description: pergunta
      ? `${pergunta.autora}, ${pergunta.oficio} de ${pergunta.cidade}, perguntou ${pergunta.hora}.`
      : undefined,
  };
}

export default async function PaginaPergunta({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pergunta = acharPergunta(slug);

  if (!pergunta) {
    notFound();
  }

  const respondida = pergunta.respostas.length > 0;

  return (
    <div className="container entrada">
      <div className="pergunta">
        <article className="folha">
          <div className="folha__cabecalho">
            <p className="etiqueta">{pergunta.categoria}</p>
            {respondida ? (
              <span className="carimbo">Respondida</span>
            ) : (
              <span className="etiqueta">aguardando resposta</span>
            )}
          </div>
          <p className="aviso aviso-exemplo">
            Exemplo escrito à mão para mostrar como o fórum vai funcionar. A
            artesã, as respostas e as curtidas são fictícias.
          </p>
          <div className="folha__corpo">
            <h1 className="folha__titulo">{pergunta.titulo}</h1>
            <div className="folha__meta">
              <p className="quem">
                <strong>{pergunta.autora}</strong> · {pergunta.oficio} ·{" "}
                {pergunta.cidade} · perguntou {pergunta.hora}
              </p>
            </div>
            <div className="texto">
              {pergunta.texto.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
            <AcoesPergunta />
          </div>
        </article>

        <div className="fluxo">
          <section aria-labelledby="titulo-respostas">
            <div className="secao-titulo">
              <h2 id="titulo-respostas">
                {pergunta.respostas.length}{" "}
                {pergunta.respostas.length === 1 ? "resposta" : "respostas"}
              </h2>
            </div>
            {pergunta.respostas.length === 0 ? (
              <p className="aviso">
                Ninguém respondeu ainda. Se você sabe fazer isso, sua resposta
                pode ser a que a pessoa procura.
              </p>
            ) : (
              <ol className="respostas">
                {pergunta.respostas.map((resposta) => (
                  <li className="nota" key={resposta.autora}>
                    <div className="texto">
                      {resposta.texto.map((paragrafo) => (
                        <p key={paragrafo}>{paragrafo}</p>
                      ))}
                    </div>
                    <p className="nota__rodape">
                      <strong>{resposta.autora}</strong> · {resposta.oficio} ·{" "}
                      {resposta.cidade} ·{" "}
                      <span className="num">{resposta.curtidas} curtidas</span>
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <CampoResposta />
        </div>

        <aside className="lateral">
          <div className="lateral__caixa">
            <h2>Quem participa</h2>
            <ul>
              {pergunta.participantes.map((participante) => (
                <li key={participante}>{participante}</li>
              ))}
            </ul>
          </div>
          <div className="lateral__caixa">
            <h2>Perguntas parecidas</h2>
            <ul>
              {pergunta.parecidas.map((parecida) => (
                <li key={parecida}>{parecida}</li>
              ))}
            </ul>
          </div>
          <div className="lateral__caixa">
            <h2>Moderação</h2>
            <p>
              Quando o fórum abrir, toda denúncia será revisada em até 24 horas.
              Quem fez a pergunta poderá bloquear outra artesã e parar de ver o
              conteúdo dela.
            </p>
          </div>
        </aside>
      </div>

      <p className="voltar">
        <Link href="/">← Voltar para as perguntas</Link>
      </p>
    </div>
  );
}
