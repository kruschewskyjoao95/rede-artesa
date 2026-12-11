---
version: 1
slug: "app"
primary_target: "app"
related_targets: []
---

# Superfície: fórum da Rede Artesã (app Next.js)

## Scope

Community forum for artisans, on the web, built inside the Next.js app. Mode: Operate. Visitor
job: publish a question and receive an answer. Audience: artisans with low to medium digital
familiarity, on phones and slow connections, in Brazilian Portuguese.

## Audience, job, proof

- Primary user: an artisan working alone at home, usually on a phone, with an irregular day.
- Job: put a real question on the counter and get an answer that she can use, without exposing
  too much of herself.
- Proof the surface must show: real questions with real dates and answer counts, a visible
  moderation layer, and her own contributions recognisable.
- Why a forum and not another feed: SEBRAE/CRAB surveyed 2,500 artisans (5% margin of error per
  region, 95% confidence). 52,3% sell on Instagram, 42,2% at local fairs, 41,8% on WhatsApp, and
  only 5,0% on marketplaces; 70,8% sell inside their own city or region. The conversation about
  pricing and materials happens off-platform, in groups nobody owns.

## Constraints

- Two widths designed together from the start: 360 px phone and desktop, same hierarchy and
  same functions.
- Light ground only in this part; tokens named by role so a dark theme can come later.
- WCAG 2.2 AA, keyboard-operable, 44 px touch targets, no information by colour alone.
- Plain Portuguese, short sentences, no software jargon.
- No gamification: no points, no leaderboards, no streak counters.
- The previous green identity is retired: no green in the new palette.
- Slow connections: fonts self-hosted (next/font/local), latin subset only, no italic file, no
  third-party request, no tracker.

## Chosen direction

A caixa de perguntas do balcão. The forum is the counter box where an artisan drops a question
and picks up the answer. The world contributes four things only: type, palette, density, and one
signature move. It never supplies the layout, the navigation model or the controls.

## Memorable moment

The counter stamp. A question that already has an answer carries the stamp in the state position,
in the same place on every screen. The stamp means "answered", never "rewarded", and it is the
only place the accent colour carries meaning.

## Unresolved

- Which routes enter the first cut.
- What happens to the retired prototype and the retired design documents.
- Whether threads can hold images (Pending: photos in the forum).
- Whether follow is direct or by request.
- Who moderates in the MVP.

## Direction contract

### THESIS

A caixa de perguntas do balcão. The forum is the counter box: a question goes in as a filled
sheet, the answer comes back on the same sheet. It refuses the card feed, the chat bubble and the
notification badge: what lives here is read as a line in a working book, and the state of a
question is visible before it is clicked.

### OWN-WORLD

Manila envelope ground (kraft, warm, never cream-white), paper sheets slightly lighter than the
ground, ink that is warm near-black, one deep umber band for the shell, one terracotta reserved
for the counter stamp and for moderation decisions. Two type families: Bitter, a slab serif with
tabular figures, for titles and for anything that behaves like a written record; Public Sans, a
grotesque born in government forms, for the interface and for body text. Counts, dates and money
set in tabular figures. The world enters as type, palette, density and the stamp; it never draws
the layout.

### STORY

The artisan opens the forum to put a question on the counter and get an answer she can use. She
recognises the place as a working desk: she writes her question on a sheet, sees the category
stamped on it, and finds out at a glance which questions were already answered. She trusts it
because the place has an owner: reports exist, blocking exists, and moderation is visible.

### FIRST VIEWPORT

The forum opens on the ledger, not on a card feed. A deep umber band across the top: project name
at the left, categories in the middle, "Entrar" at the right, and the primary action "Criar
pergunta" as a paper-coloured button on the far right. Below it, the list of questions as an
account book: date in tabular figures at the left, title dominant with the author and the city
under it, the answer count in tabular figures aligned right, and a hairline between rows, with no
cards and no shadow. A question that already has an answer carries the terracotta stamp on its
row; that stamp is the state, not a decoration, and no other element on the page is terracotta.
The topic screen keeps the same shell: the question fills a paper sheet with the category stamped
at the top left, the title dominant, the author and the time in the muted ink, then the question
text and the actions. Answers follow as sheets stacked below with a terracotta rule on the left,
each with its author, its craft and its city. The answer box sits directly under the last answer,
at the same width as the answers. On desktop a narrow right column holds "Quem participa" and
"Perguntas parecidas"; on the phone it drops below the answers. The primary action of the moment
is the answer box, not the header button.

### FORM

Code-led: the assigned direction of the roll, position 3 of 7 in the grounded list.
seed: 42c60f9a7fc2781f

### FINISH

unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
