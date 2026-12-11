"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * As categorias da banda filtram a lista de perguntas. Cada categoria tem
 * endereço próprio, então o caminho diz o que está aberto e o item certo
 * recebe aria-current.
 */
const CATEGORIAS = [
  { nome: "Todos", href: "/" },
  { nome: "Materiais", href: "/materiais" },
  { nome: "Precificação", href: "/precificacao" },
  { nome: "Mostre seu trabalho", href: "/mostre" },
];

export default function CategoriasNav() {
  const caminho = usePathname();

  return (
    <nav aria-label="Categorias">
      <ul className="categorias">
        {CATEGORIAS.map((categoria) => (
          <li key={categoria.href}>
            <Link
              href={categoria.href}
              aria-current={caminho === categoria.href ? "page" : undefined}
            >
              {categoria.nome}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
