import Link from "next/link";
import { PERGUNTAS } from "@/lib/perguntas";

/**
 * A lista de perguntas em livro-caixa. Sem categoria, mostra todas.
 */
export default function ListaPerguntas({
  categoria,
  titulo,
}: {
  categoria?: string;
  titulo?: string | null;
}) {
  const perguntas = categoria
    ? PERGUNTAS.filter((pergunta) => pergunta.categoria === categoria)
    : PERGUNTAS;
  const cabecalho = titulo === undefined ? "Perguntas" : titulo;

  return (
    <section
      aria-labelledby={cabecalho ? "titulo-lista" : undefined}
      aria-label={cabecalho ? undefined : "Lista de perguntas"}
    >
      {cabecalho ? (
        <div className="secao-titulo">
          <h2 id="titulo-lista">{cabecalho}</h2>
        </div>
      ) : null}
      <p className="dica nota-exemplo">
        Exemplos escritos à mão para mostrar como o fórum vai funcionar. As
        artesãs e as respostas são fictícias.
      </p>
      {perguntas.length === 0 ? (
        <p className="aviso">
          Ainda não há pergunta nesta categoria. Se você tiver uma, escreva que
          a gente publica quando o fórum abrir.
        </p>
      ) : (
        <ol className="livro">
          {perguntas.map((pergunta) => (
            <li className="livro__linha" key={pergunta.slug}>
              <span className="livro__data num">{pergunta.data}</span>
              <span>
                <Link
                  className="livro__titulo"
                  href={"/perguntas/" + pergunta.slug}
                >
                  {pergunta.titulo}
                </Link>
                <span className="livro__rodape">
                  {pergunta.autora} · {pergunta.oficio} · {pergunta.cidade} ·{" "}
                  {pergunta.hora}
                </span>
              </span>
              <span className="livro__contagem">
                <span className="livro__respostas num">
                  {pergunta.respostas.length}{" "}
                  {pergunta.respostas.length === 1 ? "resposta" : "respostas"}
                </span>
                {pergunta.respostas.length > 0 ? (
                  <span className="carimbo">Respondida</span>
                ) : (
                  <span className="livro__aguardando">aguardando resposta</span>
                )}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
