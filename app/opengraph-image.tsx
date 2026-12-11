import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

/**
 * Imagem de compartilhamento (Open Graph e Twitter card).
 *
 * O site é divulgação por WhatsApp, Instagram e LinkedIn: sem esta imagem,
 * o link chega como uma linha de texto sem imagem. O tamanho e a proporção
 * seguem o padrão 1200x630 aceito por WhatsApp, Instagram e Facebook.
 *
 * As fontes são as mesmas do site, mas em TTF: o `ImageResponse` aceita
 * ttf, otf e woff, e não woff2. Os arquivos em `app/fontes/og/` são as
 * versões estáticas (Bitter 700 e Public Sans 400) das fontes variáveis
 * que o site já serve.
 */

export const alt = `${SITE.name} — um lugar onde artesãs tiram dúvida umas das outras.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// As fontes não dependem de dados da requisição: lidas uma vez, no módulo.
// O ImageResponse espera ArrayBuffer, então o Buffer do Node é convertido.
async function lerFonte(caminho: string): Promise<ArrayBuffer> {
  const conteudo = await readFile(caminho);
  return conteudo.buffer.slice(
    conteudo.byteOffset,
    conteudo.byteOffset + conteudo.byteLength,
  ) as ArrayBuffer;
}

const bitter = await lerFonte(
  join(process.cwd(), "app/fontes/og/bitter-700.ttf"),
);
const publicSans = await lerFonte(
  join(process.cwd(), "app/fontes/og/public-sans-400.ttf"),
);

export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: "#fbf8f0",
        border: "4px solid #cdbf9c",
        padding: "72px",
        fontFamily: "Public Sans",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 40,
        }}
      >
        {/* A mesma marca provisória de app/icon.svg, redesenhada aqui. */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 14,
            backgroundColor: "#33291f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 20,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: "#fbf8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Os quatro pontos de app/icon.svg, desenhados com CSS: usar
                um emoji faria o satori tentar baixar uma fonte da internet. */}
            <div
              style={{
                width: 26,
                height: 26,
                display: "flex",
                flexWrap: "wrap",
                alignContent: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              {[
                [0, 0],
                [1, 0],
                [0, 1],
                [1, 1],
              ].map(([linha, coluna]) => (
                <div
                  key={`${linha}-${coluna}`}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#33291f",
                    marginLeft: coluna === 0 ? 2 : 0,
                    marginTop: linha === 0 ? 2 : 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: 38,
            color: "#5d4f39",
            display: "flex",
          }}
        >
          {SITE.name}
        </div>
      </div>

      <div
        style={{
          fontFamily: "Bitter",
          fontWeight: 700,
          fontSize: 68,
          lineHeight: 1.15,
          color: "#241f18",
          display: "flex",
          marginBottom: 28,
        }}
      >
        Um lugar onde artesãs tiram dúvida umas das outras.
      </div>

      <div
        style={{
          fontSize: 32,
          lineHeight: 1.4,
          color: "#5d4f39",
          display: "flex",
        }}
      >
        Um fórum calmo e moderado, para tirar dúvidas sobre técnica, material e
        precificação.
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Bitter", data: bitter, weight: 700, style: "normal" },
        { name: "Public Sans", data: publicSans, weight: 400, style: "normal" },
      ],
    },
  );
}
