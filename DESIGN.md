---
name: Rede Artesã
description: O fórum calmo e moderado das artesãs brasileiras
colors:
  chao: "#d8c8a8"
  papel: "#fbf8f0"
  tinta: "#241f18"
  grafite: "#5d4f39"
  umbra: "#33291f"
  carimbo: "#a2371f"
  carimbo-suave: "#f4e7e1"
  fio: "#cdbf9c"
  fio-forte: "#95855c"
typography:
  display:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "clamp(1.3rem, 2.6vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "1.1rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: '"tnum" 1'
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.14em"
    textTransform: uppercase
  micro:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.5
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.5rem"
  6: "2rem"
  7: "3rem"
rounded:
  unico: "2px"
layout:
  contentor: "62rem"
  lateral: "17rem"
components:
  botao-principal:
    backgroundColor: "{colors.umbra}"
    textColor: "{colors.papel}"
    rounded: "{rounded.unico}"
    padding: "0.5rem 1rem"
    height: "44px"
  botao-papel:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.umbra}"
    rounded: "{rounded.unico}"
    padding: "0.5rem 1rem"
    height: "44px"
  botao-contorno:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.unico}"
    padding: "0.5rem 0.75rem"
    height: "44px"
  campo:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.unico}"
    padding: "0.75rem"
    height: "44px"
  carimbo:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.carimbo}"
    rounded: "{rounded.unico}"
    padding: "0.1rem 0.4rem"
---

# Sistema de design — Rede Artesã

O fórum é uma **caixa de perguntas do balcão**: a artesã deixa uma pergunta e
volta para buscar a resposta. Este documento descreve o sistema construído em
`app/`: os tokens, os componentes e as regras que valem para qualquer tela
futura.

## Overview

O mundo vem do balcão de uma loja de artesanato: papel de envelope, tinta de
caneta, um carimbo, uma etiqueta. Ele entra pela **tipografia, pela paleta,
pela densidade e por um movimento só** — nunca pelo layout, pela navegação ou
pelos controles.

- **THESIS** — a caixa de perguntas do balcão. Recusa o card feed, a bolha de
  conversa e o contador de notificações.
- **OWN-WORLD** — chão de envelope pardo, folha de papel mais clara que o
  chão, tinta quente quase preta, uma faixa umbra para o shell, terracota
  reservada.
- **STORY** — a artesã reconhece o lugar como uma mesa de trabalho, confia
  porque o lugar tem dono: denúncia existe, bloqueio existe, moderação é
  visível.
- **FIRST VIEWPORT** — o fórum abre no livro-caixa, não no feed.

O contrato completo, com a referência do sorteio (`seed: 42c60f9a7fc2781f`),
está em `.impeccable/surfaces/app.md`.

**O que ainda não existe.** O fórum não tem banco nem login. As
perguntas em `lib/perguntas.ts` são exemplos escritos à mão, marcados como
fictícios na tela. Os botões de Curtir, Seguir e Denunciar ainda não gravam
nada — eles dizem isso ao serem clicados. O modelo de dados do MVP está em
`docs/adr/0002-modelo-dados.md`.

## Colors

| Token             | Valor     | Papel                                           | Contraste medido           |
| ----------------- | --------- | ----------------------------------------------- | -------------------------- |
| `--cor-chao`      | `#d8c8a8` | chão de envelope: fundo da página               | tinta 9,93:1               |
| `--cor-papel`     | `#fbf8f0` | folha de papel: conteúdo, folha, campo          | tinta 15,41:1              |
| `--cor-tinta`     | `#241f18` | tinta quente quase preta: texto e ícones        | 15,41:1 sobre papel        |
| `--cor-grafite`   | `#5d4f39` | grafite: texto secundário, rótulos, filetes     | 7,49:1 papel / 4,82:1 chão |
| `--cor-umbra`     | `#33291f` | umbra: a faixa do shell                         | papel 13,39:1              |
| `--cor-carimbo`   | `#a2371f` | terracota: o carimbo e as decisões de moderação | 6,38:1 sobre papel         |
| `--cor-fio`       | `#cdbf9c` | fio: separador de 1px entre linhas              | decorativo                 |
| `--cor-fio-forte` | `#95855c` | borda de campo e de interface (precisa 3:1)     | 3,42:1 sobre papel         |

**Regra do terracota.** O terracota marca **um** estado — a pergunta que já
tem resposta — e as decisões de moderação. Nada mais na tela é terracota. A
categoria, a curtida e a espera ficam em grafite. Isso mantém o carimbo
legível como informação e não como enfeite.

## Typography

Duas famílias, servidas pelo próprio projeto (`app/fontes/`), sem requisição
a terceiros:

| Família     | Bytes (latin, variável) | Para quê                         | Por quê                                                         |
| ----------- | ----------------------- | -------------------------------- | --------------------------------------------------------------- |
| Bitter      | 34.072                  | títulos, títulos de lista, seção | Slab de tela com algarismos tabulares: cara de registro escrito |
| Public Sans | 26.456                  | interface, corpo, rótulos        | Grotesque humanista nascido em formulário de governo            |

Somadas: **60 KB**, duas requisições. O subconjunto `latin` (U+0000-00FF)
cobre toda a ortografia de pt-BR — `latin-ext` é desnecessário e foi
descartado. Nenhum arquivo itálico é carregado. Ambas têm `tnum`, então
datas, contagens e números de curtida alinham em coluna.

A hierarquia vai de 0,8rem (rótulo em caixa alta) a 2,5rem (título da
página), com o peso 600 como degrau principal e o Bitter sempre um degrau
acima do Public Sans. O corpo tem 1,0625rem e linha 1,6.

## Layout

Contentor de 62rem com margem automática; corpo de texto com no máximo 68
caracteres por linha e 62 na pergunta; coluna lateral de 17rem. A página da pergunta é uma grade de três áreas:
folha e lateral lado a lado no desktop, com as respostas abaixo da folha; no
celular a coluna desce para depois das respostas. A lista de perguntas é uma
tabela de três colunas — data, título, contagem — que vira uma coluna só
abaixo de 40rem.

Espaço de 0,25rem a 3rem (`--espaco-1` … `--espaco-7`).

## Elevation & Depth

**Sem sombra.** A folha de papel se apoia no chão de envelope por fio de 1px,
não por sombra: o mundo é papel sobre envelope, não vidro sobre vidro. O
único relevo do sistema é o carimbo, e ele é um traço de tinta, não uma
elevação.

## Shapes

Raio único de 2px, em tudo. Sem pílula, sem cartão arredondado. A forma
vinda do papel é reta: fio reto, folha reta, botão reto.

## Components

### A banda (shell)

Faixa umbra no topo, com o nome do projeto à esquerda, as categorias no meio e
a ação principal à direita. No celular, a marca e o botão ficam na primeira
linha e as categorias quebram em duas linhas. As categorias são rotas de
verdade (`/`, `/materiais`, `/precificacao`, `/mostre`): cada uma filtra a
lista e a que está aberta recebe `aria-current="page"`. Nenhuma categoria
fica cortada nem escondida atrás de rolagem sem afordância.

### O livro-caixa (lista de perguntas)

Cada pergunta é uma linha, não um cartão: sem sombra, sem raio, separada por
fio de 1px. Três colunas — data em algarismos tabulares, título dominante com
autor, ofício, cidade e tempo por baixo, e a contagem de respostas alinhada à
direita. A linha de uma pergunta respondida carrega o carimbo.

### A folha (página da pergunta)

A pergunta ocupa uma folha de papel com cabeçalho em chão: categoria à
esquerda, carimbo à direita. Título dominante, autoria em grafite, texto em
máxima de 62 caracteres por linha, e as ações (Curtir, Seguir, Denunciar)
discretas. As respostas descem abaixo da folha, na largura de leitura, com
filete de grafite à esquerda. No desktop, a coluna lateral fica ao lado; no
celular, ela desce para depois das respostas.

### O campo de resposta

Campo real: a artesã escreve e o que acontece é dito. Como o fórum ainda não
abriu, o envio mostra um aviso honesto em vez de fingir que a resposta foi
gravada. O mesmo princípio vale para a lista de espera: o formulário grava de
verdade no Supabase.

### Ações da folha (Curtir, Seguir, Denunciar)

Também honestas: cada botão responde com o que vai acontecer ("Curtir abre com
o fórum. Por enquanto nada é gravado aqui.") em vez de sumir em silêncio. E o
texto da caixa de moderação é escrito no futuro ("Quando o fórum abrir, toda
denúncia será revisada…"), para não prometer um prazo que nada cumpre hoje.

### O dado de exemplo

A home diz que as perguntas são fictícias. A página de cada pergunta repete a
marcação no alto da folha, porque um link direto não pode apresentar dado
inventado como fato.

### Superfícies do navegador

Seleção de texto, cursor de texto e demais partes que não foram desenhadas
recebem a paleta: `::selection` é umbra com texto papel, e o cursor do campo
é tinta. É o sinal mais barato de que a página foi construída, não montada.

### Botões

- `.botao` — principal, fundo umbra, texto papel. Mínimo de 44px de altura.
- `.botao--papel` — principal sobre fundo escuro (a ação da banda).
- `.botao--contorno` — secundário, contorno de fio-forte.
- `.botao--discreto` — ação dentro da folha (Curtir, Seguir, Denunciar).

## Do's and Don'ts

1. **O mundo entra por quatro portas apenas:** tipografia, paleta, densidade e o
   carimbo. Layout, navegação e controles são os padrão da web.
2. **Sem cartão onde cabe uma linha.** Lista é linha com fio; só a pergunta
   em si é folha.
3. **Um acento, um significado.** Terracota é estado "respondida" e
   moderação.
4. **Número sempre alinhado.** Data, contagem e dinheiro em algarismos
   tabulares (`.num`).
5. **Toda cor tem par medido.** Texto nunca abaixo de 4,5:1, interface nunca
   abaixo de 3:1. O valor de cada par está na tabela de tokens.
6. **Português de gente.** Frases curtas, sem jargão de software, e sem
   metáfora forçada: o balcão aparece no desenho, não no texto corrido.
7. **Nada que finja funcionar.** O que ainda não existe diz que não existe —
   botões, prazos e moderação também dizem.
8. **Alvo de toque de 44px**, foco sempre visível, e nenhuma informação
   transmitida só por cor.
9. **Sem gamificação.** Sem pontos, sem selos de pontuação, sem sequências.
10. **A direção do verde morreu.** O verde anterior não volta.
