import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ListaPerguntas from "@/components/ListaPerguntas";

const CATEGORIAS: Record<string, string> = {
  materiais: "Materiais",
  precificacao: "Precificação",
  mostre: "Mostre seu trabalho",
};

export function generateStaticParams() {
  return Object.keys(CATEGORIAS).map((categoria) => ({ categoria }));
}

// A página inteira depende da categoria, então ela bloqueia.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const nome = CATEGORIAS[categoria];

  return {
    title: nome ? `Perguntas de ${nome.toLowerCase()}` : "Perguntas",
  };
}

export default async function PaginaCategoria({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const nome = CATEGORIAS[categoria];

  if (!nome) {
    notFound();
  }

  return (
    <div className="container entrada">
      <h1>Perguntas de {nome.toLowerCase()}.</h1>
      <p className="entrada__frase">O mesmo caderno, aberto só numa aba.</p>
      <ListaPerguntas categoria={nome} titulo={null} />
    </div>
  );
}
