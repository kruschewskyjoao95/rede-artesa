/**
 * Perguntas de exemplo. Servem para mostrar como o fórum vai ficar enquanto
 * o banco de dados não existe: são dados de demonstração, escrita à mão.
 */
export type Pergunta = {
  slug: string;
  titulo: string;
  categoria: string;
  autora: string;
  oficio: string;
  cidade: string;
  data: string;
  hora: string;
  texto: string[];
  respostas: {
    autora: string;
    oficio: string;
    cidade: string;
    texto: string[];
    curtidas: number;
  }[];
  parecidas: string[];
  participantes: string[];
};

export const PERGUNTAS: Pergunta[] = [
  {
    slug: "precificar-tempo-de-trabalho",
    titulo: "Como vocês precificam o tempo de trabalho de uma peça?",
    categoria: "Precificação",
    autora: "Marta Ribeiro",
    oficio: "Crochê",
    cidade: "Recife, PE",
    data: "11 de dez",
    hora: "há 2 horas",
    texto: [
      "Precifico crochê contando o material pelo custo de compra e dividindo por três. Mas quando a peça leva dez horas e o material custou vinte reais, não sei se o preço fecha.",
      "Hoje eu somo material, somo as horas multiplicadas por um valor fixo e arredondo. O problema é que as horas eu estimo de cabeça, e a cliente pergunta por que está tão caro.",
      "Como vocês fazem? Tem algum cálculo que dê para escrever e mostrar para quem manda o pedido?",
    ],
    respostas: [
      {
        autora: "Cleide Souza",
        oficio: "Cerâmica",
        cidade: "Campinas, SP",
        texto: [
          "Eu anoto as horas num caderno, com o cronômetro ligado, e somo por etapa. Não é exato, mas dá para mostrar: “esse ponto levou duas horas”.",
        ],
        curtidas: 9,
      },
      {
        autora: "Tomires Lima",
        oficio: "Costura",
        cidade: "Goiânia, GO",
        texto: [
          "Faço um preço por hora que eu chamo de “minha hora” e escrevo num papel colado na parede. Aí qualquer preço sai de cabeça, sem fazer conta na frente da cliente.",
        ],
        curtidas: 5,
      },
    ],
    parecidas: [
      "Encomenda com material da cliente: como precificar?",
      "Quanto cobrar por um personalize?",
      "Perdi o controle do custo quando increasei o preço do fio",
    ],
    participantes: [
      "Marta Ribeiro — perguntou",
      "Cleide Souza — respondeu",
      "Tomires Lima — respondeu",
    ],
  },
  {
    slug: "quanto-fio-uma-pecanca-gasta",
    titulo: "Como calcular quanto fio uma peça vai gastar?",
    categoria: "Materiais",
    autora: "Rosana Fields",
    oficio: "Tricô",
    cidade: "Belo Horizonte, MG",
    data: "10 de dez",
    hora: "ontem",
    texto: [
      "Sempre erro nessa conta. Faço uma amostra e peso, mas quando compro o fio em novelo maior o rendimento muda e o preço vai embora.",
      "Alguém tem um jeito de calcular isso que dê para repetir toda vez?",
    ],
    respostas: [
      {
        autora: "Cleide Souza",
        oficio: "Cerâmica",
        cidade: "Campinas, SP",
        texto: [
          "O que muda o rendimento é o tipo de ponto, a espessura do fio, o tamanho da agulha e a tensão da mão. Eu peso a amostra com a mesma tensão da peça.",
        ],
        curtidas: 14,
      },
      {
        autora: "Marta Ribeiro",
        oficio: "Crochê",
        cidade: "Recife, PE",
        texto: [
          "Compro fio só em novelo fechado, com a etiqueta do grams. Aí eu peso, anoto quantos pontos saem de 50 gramas e uso essa conta para tudo.",
        ],
        curtidas: 11,
      },
    ],
    parecidas: [
      "Vale a pena comprar fio no kilo?",
      "Como guardar fio que sobrou sem embolar?",
    ],
    participantes: [
      "Rosana Fields — perguntou",
      "Cleide Souza — respondeu",
      "Marta Ribeiro — respondeu",
    ],
  },
  {
    slug: "margem-de-10-por-cento-no-custo",
    titulo: "Como vocês decidem a margem do custo da peça?",
    categoria: "Precificação",
    autora: "Iracema Prado",
    oficio: "Bordado",
    cidade: "Salvador, BA",
    data: "9 de dez",
    hora: "há 3 dias",
    texto: [
      "Meus costos eu já sei de cabeça, o que me pega é a margem. Coloco 10% e parece pouco. Coloco 30% e a cliente diz que está caro.",
      "Como vocês decidem essa margem sem perder o cliente?",
    ],
    respostas: [],
    parecidas: [
      "Como vocês precificam o tempo de trabalho de uma peça?",
      "Quanto cobrar por um presente personalizado?",
    ],
    participantes: ["Iracema Prado — perguntou"],
  },
  {
    slug: "entrega-para-cliente-do-outro-estado",
    titulo: "Como vocês entregam para cliente de outro estado?",
    categoria: "Mostre seu trabalho",
    autora: "Jussara Bento",
    oficio: "Feltro",
    cidade: "Manaus, AM",
    data: "8 de dez",
    hora: "há 4 dias",
    texto: [
      "Já mandei para cliente de longe e o frete comeu metade do preço. Agora peço o frete adiantado, mas metade desiste.",
      "Tem como achar um jeito de entregar mais barato sem perder a peça no caminho?",
    ],
    respostas: [
      {
        autora: "Tomires Lima",
        oficio: "Costura",
        cidade: "Goiânia, GO",
        texto: [
          "Uso os Correios com código de rastreio e embrulho em plástico bolha. Se passar de três dias, o cliente já reclama antes de chegar.",
        ],
        curtidas: 6,
      },
    ],
    parecidas: [
      "Embalagem para viagem: o que funciona?",
      "Cliente pediu entrega e sumiu",
    ],
    participantes: ["Jussara Bento — perguntou", "Tomires Lima — respondeu"],
  },
  {
    slug: "pontos-por-centimetro-na-ficha",
    titulo: "Como vocês registram os pontos por centímetro de um padrão?",
    categoria: "Materiais",
    autora: "Neusa Jardim",
    oficio: "Crochê",
    cidade: "Curitiba, PR",
    data: "7 de dez",
    hora: "há 5 dias",
    texto: [
      "Tenho uns trinta padrões guardados e perco a ficha de cada um. Quero voltar a annotate os pontos por centímetro e o número de novelos.",
      "Vocês usam alguma ficha pronta ou escrevem à mão?",
    ],
    respostas: [
      {
        autora: "Rosana Fields",
        oficio: "Tricô",
        cidade: "Belo Horizonte, MG",
        texto: [
          "Escrevo à mão num caderno de capa dura, com o desenho do ponto do lado. Já perdi dois, mas os que ficaram salvos valem mais que app.",
        ],
        curtidas: 8,
      },
    ],
    parecidas: [
      "Como calcular quanto fio uma peça vai gastar?",
      "Onde vocês guardam os padrões?",
    ],
    participantes: ["Neusa Jardim — perguntou", "Rosana Fields — respondeu"],
  },
];

export function acharPergunta(slug: string) {
  return PERGUNTAS.find((pergunta) => pergunta.slug === slug);
}
