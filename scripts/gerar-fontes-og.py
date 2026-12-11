#!/usr/bin/env python3
"""
Gera as fontes TTF usadas pela imagem de compartilhamento.

A imagem Open Graph é desenhada pelo ImageResponse, que aceita ttf, otf e
woff — e não woff2, que é o formato que o site serve no navegador. Este
script pega as fontes variáveis do projeto e grava versões estáticas em
`app/fontes/og/`, já no formato certo.

Precisa de fontTools:  pip install fonttools brotli

Uso:  python3 scripts/gerar-fontes-og.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RAIZ = Path(__file__).resolve().parent.parent

# (fonte variável de origem, peso, arquivo gerado)
FONTES = [
    ("app/fontes/bitter-latin-var.woff2", 700, "app/fontes/og/bitter-700.ttf"),
    ("app/fontes/public-sans-latin-var.woff2", 400, "app/fontes/og/public-sans-400.ttf"),
]


def main() -> None:
    for origem, peso, destino in FONTES:
        fonte = TTFont(RAIZ / origem)
        instancia = instantiateVariableFont(
            fonte, {"wght": peso}, updateFontNames=True, overlap=True
        )
        # O flavor woff2 vem junto da origem; o ImageResponse não aceita.
        instancia.flavor = None
        instancia.save(RAIZ / destino)
        print(f"gerado {destino}")


if __name__ == "__main__":
    main()
