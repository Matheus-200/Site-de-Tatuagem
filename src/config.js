// ============================================================
// config.js — EDITE AQUI TODOS OS DADOS DA TATUADORA
// ============================================================

const CONFIG = {
  // --- IDENTIDADE ---
  nomeArtistico: "Luna",
  nomeCompleto:  "Luna Vasconcelos",
  slogan:        "Arte na Pele",
  cidade:        "Curitiba, PR",

  // --- CONTATO ---
  whatsapp:  "5541999999999",   // código país + DDD + número (sem espaços)
  email:     "Luna@email.com",
  telefone:  "(41) 9 9999-9999",
  instagram: "luna.ink.tattoo",     // sem o @

  // --- BIO / PORTFÓLIO ---
  bio: [
    "Luna Vasconcelos começou sua história na tatuagem aos 17 anos, movida por uma paixão que sempre foi maior do que a idade. Concluiu seu curso em 2024 e, desde então, construiu seu próprio caminho — independente, autoral e cheio de intenção.",

    "Cada traço que cria carrega influência da música, sua grande companheira criativa. Entre uma sessão e outra, o caderno de desenhos nunca descansa. A arte não para. Com 20 anos e uma trajetória que já inspira, Luna tem os olhos voltados para além das fronteiras — com o sonho de levar seu trabalho pelo mundo e tatuar histórias em peles de todos os lugares.",
    "Atua em Curitiba, PR, com agendamento exclusivo e atendimento individualizado.",
  ],
  especialidades: ["Blackwork", "Fineline", "Colorido", "Desenhos"], 
  stats: [
    { numero: "25+", label: "Tatuagens" },
    { numero: "3",    label: "Anos" },
    { numero: "4",    label: "Estilos" },
  ],

  // --- GALERIA ---
  // Para adicionar fotos: coloque o arquivo em public/fotos/galeria/
  // e adicione um objeto abaixo com { src, alt, categoria }
  // categoria: "blackwork" | "fineline" | "colorido" | "desenhos"
  galeria: [
    { src: "/fotos/galeria/bl01.jpg", alt: "Blackwork",       categoria: "blackwork" },
    { src: "/fotos/galeria/bl02.jpg", alt: "Blackwork",   categoria: "blackwork" },
    { src: "/fotos/galeria/bl03.jpg", alt: "Blackwork",      categoria: "blackwork"  },
    { src: "/fotos/galeria/fine01.jpg", alt: "Fineline minimalista",   categoria: "fineline"  },
    { src: "/fotos/galeria/fine02.png", alt: "Fineline minimalista",   categoria: "fineline"  },
    { src: "/fotos/galeria/fine03.jpg", alt: "Fineline minimalista",   categoria: "fineline"  },
    { src: "/fotos/galeria/col01.png", alt: "Colorido aquarela",      categoria: "colorido"  },
    { src: "/fotos/galeria/col02.png", alt: "Colorido aquarela",      categoria: "colorido"  },
    { src: "/fotos/galeria/col03.jpg", alt: "Colorido aquarela",      categoria: "colorido"  },
    { src: "/fotos/galeria/des01.jpg", alt: "Desenho ilustração",     categoria: "desenhos"  },
    { src: "/fotos/galeria/des02.jpg", alt: "Desenho ilustração",     categoria: "desenhos"  },
    { src: "/fotos/galeria/des03.jpg", alt: "Desenho ilustração",     categoria: "desenhos"  },
  ],

  // --- ESTILOS ---
  estilos: [
    {
      nome: "Blackwork",
      foto: "/fotos/estilos/black.jpg",
      caracteristicas: "Composições em tinta preta sólida com alto contraste, formas geométricas e preenchimentos expressivos.",
      traco:    "Traços grossos, áreas sólidas preenchidas e linhas precisas em preto puro.",
      tecnica:  "Pontilhismo, preenchimento sólido, geometria e padrões tribais contemporâneos.",
    },
    {
      nome: "Fineline",
      foto: "/fotos/estilos/Fine.jpg",
      caracteristicas: "Linhas extremamente finas, delicadas e precisas com aparência etérea e sofisticada.",
      traco:    "Traços finíssimos com mínimo de 0,18mm, criando texturas quase fotográficas.",
      tecnica:  "Agulha única (single needle), micro-sombreamento e detalhes botânicos realistas.",
    },
    {
      nome: "Colorido",
      foto: "/fotos/estilos/colo.jpg",
      caracteristicas: "Paleta rica e vibrante com transições suaves de cor e efeitos de iluminação realistas.",
      traco:    "Outline marcado com preenchimento degradê, realismo fotográfico e aquarela.",
      tecnica:  "Blending de cores, shading a cores, aquarela e neotradicional vibrante.",
    },
    {
      nome: "Desenhos",
      foto: "/fotos/estilos/ref.jpg",
      caracteristicas: "Ilustrações personalizadas com traço autoral, referências artísticas e estilo único.",
      traco:    "Linhas expressivas, texturas artísticas e composições narrativas.",
      tecnica:  "Ilustração vetorial adaptada, esboço tattoo e arte conceitual personalizada.",
    },
  ],

  // --- AVALIAÇÕES ---
  avaliacoes: [
    {
      texto:  "A Luna superou todas as expectativas. Ela entendeu exatamente o que eu queria e transformou minha ideia numa obra de arte. Traço impecável e atendimento incrível!",
      autor:  "Mariana Costa",
      detalhe: "Fineline · Julho 2024",
    },
    {
      texto:  "Melhor experiência que já tive em estúdio de tatuagem. Ambiente aconchegante, profissional extremamente cuidadosa e o resultado ficou além do que imaginei.",
      autor:  "Rafael Mendes",
      detalhe: "Blackwork · Setembro 2024",
    },
    {
      texto:  "Fiz uma peça colorida enorme nas costas e estou completamente apaixonada. Cada detalhe é perfeito, as cores vibrantes e a cicatrização foi ótima.",
      autor:  "Camila Ferreira",
      detalhe: "Colorido · Outubro 2024",
    },
    {
      texto: "Eu achei incrível o que a Luna fez. Ela tatoou duas andorinhas no meu braço, além do cuidado visível durante a tatuagem, ficou perfeito no final. Valeu Luna !!!",
      autor: "Matheus Gabriel",
      detalhe: "Blackwork · Julho 2025"
    },
  ],
};
export default CONFIG;
