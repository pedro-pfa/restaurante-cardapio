/* =============================================================
   DADOS DO CARDÁPIO
   -------------------------------------------------------------
   É AQUI que adicionas, removes ou alteras os pratos.

   Campos de cada prato:
     id                 -> número único (usado no link do detalhe)
     nome               -> nome do prato
     categoria          -> "Entradas", "Pratos Principais",
                           "Sobremesas" ou "Bebidas"
     preco              -> só o número, sem "Kz" (ex.: 8500)
     descricao          -> frase curta (aparece no cartão)
     descricaoCompleta  -> texto maior (página de detalhe)
     ingredientes       -> lista de ingredientes
     tempo              -> tempo de preparação
     destaque           -> true = aparece na página inicial
     imagemLocal        -> a TUA foto, dentro da pasta assets/
     imagemPlaceholder  -> foto da internet usada se a tua não existir
   ============================================================= */

const CATEGORIAS = ["Entradas", "Pratos Principais", "Sobremesas", "Bebidas"];

/* Pequena ajuda para montar os links do Unsplash com o mesmo tamanho */
const unsplash = (codigo) =>
  `https://images.unsplash.com/${codigo}?auto=format&fit=crop&w=900&q=75`;

const MENU = [
  {
    id: 1,
    nome: "Chamuças de Carne",
    categoria: "Entradas",
    preco: 2500,
    descricao: "Quatro chamuças estaladiças com molho picante da casa.",
    descricaoCompleta:
      "Massa fina e estaladiça, recheada com carne temperada com cebola, alho e especiarias. Servidas quentes, com o nosso molho picante à parte.",
    ingredientes: ["Carne de vaca", "Massa fina", "Cebola", "Alho", "Especiarias"],
    tempo: "15 min",
    destaque: false,
    imagemLocal: "assets/imagem1.png",
    imagemPlaceholder: unsplash("photo-1601050690597-df0568f70950")
  },
  {
    id: 2,
    nome: "Salada Tropical",
    categoria: "Entradas",
    preco: 3200,
    descricao: "Folhas frescas, manga, abacate e vinagrete de limão.",
    descricaoCompleta:
      "Uma entrada leve e colorida, com folhas frescas, manga madura, abacate, tomate-cereja e um vinagrete de limão preparado na hora.",
    ingredientes: ["Alface", "Manga", "Abacate", "Tomate-cereja", "Limão", "Azeite"],
    tempo: "10 min",
    destaque: false,
    imagemLocal: "assets/imagem2.png",
    imagemPlaceholder: unsplash("photo-1546069901-ba9599a7e63c")
  },
  {
    id: 3,
    nome: "Muamba de Galinha",
    categoria: "Pratos Principais",
    preco: 8500,
    descricao: "O clássico angolano, com funge, quiabos e óleo de palma.",
    descricaoCompleta:
      "Galinha cozinhada lentamente em molho de dendém, com quiabos e abóbora. Acompanha funge, como manda a tradição.",
    ingredientes: ["Galinha", "Dendém", "Quiabo", "Abóbora", "Alho", "Funge"],
    tempo: "35 min",
    destaque: true,
    imagemLocal: "assets/imagem3.png",
    imagemPlaceholder: unsplash("photo-1604908176997-125f25cc6f3d")
  },
  {
    id: 4,
    nome: "Mufete",
    categoria: "Pratos Principais",
    preco: 9800,
    descricao: "Peixe grelhado, feijão de óleo de palma, banana e batata-doce.",
    descricaoCompleta:
      "Peixe fresco grelhado na brasa, servido com feijão de óleo de palma, banana-pão, batata-doce, mandioca e molho de cebola.",
    ingredientes: ["Peixe fresco", "Feijão", "Óleo de palma", "Banana-pão", "Batata-doce", "Mandioca"],
    tempo: "40 min",
    destaque: true,
    imagemLocal: "assets/imagem4.png",
    imagemPlaceholder: unsplash("photo-1519708227418-c8fd9a32b7a2")
  },
  {
    id: 5,
    nome: "Calulu de Peixe",
    categoria: "Pratos Principais",
    preco: 8900,
    descricao: "Peixe fresco e seco com legumes, em molho rico e aromático.",
    descricaoCompleta:
      "Combinação de peixe fresco e peixe seco, estufada com folhas de batata-doce, quiabo, beringela e tomate. Acompanha funge.",
    ingredientes: ["Peixe fresco", "Peixe seco", "Folhas de batata-doce", "Quiabo", "Beringela", "Tomate"],
    tempo: "40 min",
    destaque: false,
    imagemLocal: "assets/imagem5.png",
    imagemPlaceholder: unsplash("photo-1547592180-85f173990554")
  },
  {
    id: 6,
    nome: "Bife à Casa",
    categoria: "Pratos Principais",
    preco: 10500,
    descricao: "Bife suculento com ovo, batata frita e molho especial.",
    descricaoCompleta:
      "Bife grelhado no ponto à tua escolha, coberto com ovo estrelado e molho especial da casa. Acompanha batata frita e arroz branco.",
    ingredientes: ["Carne de vaca", "Ovo", "Batata", "Arroz", "Alho", "Molho da casa"],
    tempo: "30 min",
    destaque: true,
    imagemLocal: "assets/imagem6.png",
    imagemPlaceholder: unsplash("photo-1600891964599-f61ba0e24092")
  },
  {
    id: 7,
    nome: "Mousse de Maracujá",
    categoria: "Sobremesas",
    preco: 2800,
    descricao: "Cremosa, fresca e com o equilíbrio certo de acidez.",
    descricaoCompleta:
      "Mousse leve feita com polpa natural de maracujá, finalizada com as próprias sementes.",
    ingredientes: ["Maracujá", "Natas", "Leite condensado"],
    tempo: "5 min",
    destaque: false,
    imagemLocal: "assets/imagem7.png",
    imagemPlaceholder: unsplash("photo-1488477181946-6428a0291777")
  },
  {
    id: 8,
    nome: "Bolo de Chocolate",
    categoria: "Sobremesas",
    preco: 3000,
    descricao: "Fatia generosa com cobertura de chocolate negro.",
    descricaoCompleta:
      "Bolo húmido de chocolate com camadas de recheio cremoso e cobertura de chocolate negro.",
    ingredientes: ["Chocolate negro", "Farinha", "Ovos", "Manteiga", "Açúcar"],
    tempo: "5 min",
    destaque: true,
    imagemLocal: "assets/imagem8.png",
    imagemPlaceholder: unsplash("photo-1578985545062-69928b1d9587")
  },
  {
    id: 9,
    nome: "Sumo de Múcua",
    categoria: "Bebidas",
    preco: 1800,
    descricao: "Sumo natural do fruto do imbondeiro, bem gelado.",
    descricaoCompleta:
      "Preparado com o fruto do imbondeiro, é uma bebida cremosa e refrescante, com um toque ligeiramente ácido.",
    ingredientes: ["Múcua", "Água", "Açúcar"],
    tempo: "5 min",
    destaque: false,
    imagemLocal: "assets/imagem9.png",
    imagemPlaceholder: unsplash("photo-1544145945-f90425340c7e")
  },
  {
    id: 10,
    nome: "Limonada com Hortelã",
    categoria: "Bebidas",
    preco: 1500,
    descricao: "Limão espremido na hora, hortelã fresca e muito gelo.",
    descricaoCompleta:
      "A escolha perfeita para os dias quentes: limão espremido na hora, folhas de hortelã e gelo.",
    ingredientes: ["Limão", "Hortelã", "Água", "Açúcar", "Gelo"],
    tempo: "5 min",
    destaque: false,
    imagemLocal: "assets/imagem10.png",
    imagemPlaceholder: unsplash("photo-1513558161293-cdaf765ed2fd")
  }
];
