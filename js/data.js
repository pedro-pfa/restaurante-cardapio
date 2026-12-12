const CATEGORIAS = ["Pratos Principais", "Bebidas"];

const unsplash = (codigo) =>
  `https://images.unsplash.com/${codigo}?auto=format&fit=crop&w=900&q=75`;

const MENU = [
  {
    id: 1,
    nome: "Funge com Muamba de Coxa e Feijão de Óleo de Palma",
    categoria: "Pratos Principais",
    preco: 2500,
    descricao: "O clássico angolano, com funge, quiabos e óleo de palma.",
    descricaoCompleta: "Funge acompanhado de muamba de coxa de galinha e feijão de óleo de palma. Preparado com o sabor da nossa terra.",
    ingredientes: ["Funge", "Coxa de galinha", "Dendém", "Quiabo", "Feijão de óleo de palma"],
    tempo: "35 min",
    destaque: true,
    imagemLocal: "assets/imagem1.png",
    imagemPlaceholder: unsplash("photo-1604908176997-125f25cc6f3d")
  },
  {
    id: 2,
    nome: "Mufete de Peixe Carapau",
    categoria: "Pratos Principais",
    preco: 3500,
    descricao: "Peixe grelhado, feijão de óleo de palma, banana e batata-doce.",
    descricaoCompleta: "Peixe carapau fresco grelhado na brasa, servido com feijão de óleo de palma, banana-pão, batata-doce, mandioca e molho de cebola.",
    ingredientes: ["Peixe carapau", "Feijão", "Óleo de palma", "Banana-pão", "Batata-doce", "Mandioca"],
    tempo: "40 min",
    destaque: true,
    imagemLocal: "assets/imagem2.png",
    imagemPlaceholder: unsplash("photo-1519708227418-c8fd9a32b7a2")
  },
  {
    id: 3,
    nome: "Lombo Assado na Brasa",
    categoria: "Pratos Principais",
    preco: 3500,
    descricao: "Com arroz, salada e batata frita ou feijão.",
    descricaoCompleta: "Lombo de porco assado na brasa, acompanhado de arroz, salada e batata frita (ou feijão).",
    ingredientes: ["Lombo de porco", "Arroz", "Salada", "Batata", "Feijão"],
    tempo: "30 min",
    destaque: true,
    imagemLocal: "assets/imagem3.png",
    imagemPlaceholder: unsplash("photo-1600891964599-f61ba0e24092")
  },
  {
    id: 4,
    nome: "Churrasco com Arroz de Cenoura",
    categoria: "Pratos Principais",
    preco: 2250,
    descricao: "Salada e batata frita ou feijão.",
    descricaoCompleta: "Churrasco de carne assada na brasa, servido com arroz de cenoura, salada e batata frita (ou feijão).",
    ingredientes: ["Carne de vaca", "Arroz de cenoura", "Salada", "Batata", "Feijão"],
    tempo: "25 min",
    destaque: false,
    imagemLocal: "assets/imagem4.png",
    imagemPlaceholder: unsplash("photo-1555939594-58d7cb561ad1")
  },
  {
    id: 5,
    nome: "Frango Panado",
    categoria: "Pratos Principais",
    preco: 2500,
    descricao: "Com arroz de cenoura, salada e batata frita.",
    descricaoCompleta: "Frango panado crocante, acompanhado de arroz de cenoura, salada fresca e batata frita.",
    ingredientes: ["Frango", "Pão ralado", "Arroz de cenoura", "Salada", "Batata"],
    tempo: "25 min",
    destaque: false,
    imagemLocal: "assets/imagem5.png",
    imagemPlaceholder: unsplash("photo-1562967914-608f82629710")
  },
  {
    id: 6,
    nome: "Peixe Assado na Brasa",
    categoria: "Pratos Principais",
    preco: 3500,
    descricao: "Com arroz de cenoura, salada e feijão.",
    descricaoCompleta: "Peixe fresco assado na brasa, servido com arroz de cenoura, salada e feijão.",
    ingredientes: ["Peixe", "Arroz de cenoura", "Salada", "Feijão"],
    tempo: "35 min",
    destaque: false,
    imagemLocal: "assets/imagem6.png",
    imagemPlaceholder: unsplash("photo-1519708227418-c8fd9a32b7a2")
  },
  {
    id: 7,
    nome: "Churrasco Assado na Brasa",
    categoria: "Pratos Principais",
    preco: 2250,
    descricao: "Com arroz e feijão ou batata frita e salada.",
    descricaoCompleta: "Churrasco assado na brasa, acompanhado de arroz e feijão (ou batata frita) e salada.",
    ingredientes: ["Carne de vaca", "Arroz", "Feijão", "Batata", "Salada"],
    tempo: "25 min",
    destaque: false,
    imagemLocal: "assets/imagem7.png",
    imagemPlaceholder: unsplash("photo-1555939594-58d7cb561ad1")
  },
  {
    id: 8,
    nome: "Funge com Churrasco e Gimboa Refogada",
    categoria: "Pratos Principais",
    preco: 2250,
    descricao: "Com molho de tomate e gimboa refogada.",
    descricaoCompleta: "Funge acompanhado de churrasco assado na brasa, molho de tomate e gimboa refogada.",
    ingredientes: ["Funge", "Carne de vaca", "Molho de tomate", "Gimboa"],
    tempo: "30 min",
    destaque: false,
    imagemLocal: "assets/imagem8.png",
    imagemPlaceholder: unsplash("photo-1547592180-85f173990554")
  },
  {
    id: 9,
    nome: "Funge com Peixe Assado e Gimboa",
    categoria: "Pratos Principais",
    preco: 3500,
    descricao: "Com molho de tomate e gimboa refogada.",
    descricaoCompleta: "Funge acompanhado de peixe assado na brasa, molho de tomate e gimboa refogada.",
    ingredientes: ["Funge", "Peixe", "Molho de tomate", "Gimboa"],
    tempo: "35 min",
    destaque: false,
    imagemLocal: "assets/imagem9.png",
    imagemPlaceholder: unsplash("photo-1547592180-85f173990554")
  },
  {
    id: 10,
    nome: "Sumo Natural",
    categoria: "Bebidas",
    preco: 500,
    descricao: "Sumo fresco do dia.",
    descricaoCompleta: "Sumo natural preparado na hora. Pergunte ao empregado pelos sabores disponíveis.",
    ingredientes: ["Fruta natural"],
    tempo: "5 min",
    destaque: false,
    imagemLocal: "assets/imagem10.png",
    imagemPlaceholder: unsplash("photo-1513558161293-cdaf765ed2fd")
  },
  {
    id: 11,
    nome: "Sumol (Garrafa)",
    categoria: "Bebidas",
    preco: 500,
    descricao: "Sumol em garrafa, bem gelado.",
    descricaoCompleta: "Refrigerante Sumol em garrafa. Vários sabores disponíveis.",
    ingredientes: ["Sumol"],
    tempo: "1 min",
    destaque: false,
    imagemLocal: "assets/imagem11.png",
    imagemPlaceholder: unsplash("photo-1622483767028-3f66f32aef97")
  }
];
