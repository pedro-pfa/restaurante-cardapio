/* =============================================================
   SCRIPT PRINCIPAL DO SITE
   ============================================================= */

const CONFIG = {
  nome: "Restaurante da Rua da Missão",
  slogan: "Comida caseira com qualidade a 100%",
  whatsapp: "244921065847",
  telefone: "+244 921 065 847 / +244 943 628 691",
  email: "mixzonedigital@gmail.com", 
  morada: "Rua da Missão, ao lado do Hotel Tivoli e da Universidade Metodista, Ingombotas, Luanda, Angola",
  mapaPesquisa: "Hotel Tivoli, Ingombotas, Luanda, Angola",
  horarios: [
    { dia: "Segunda-feira", horas: "08:00 – 22:00" },
    { dia: "Terça-feira",   horas: "08:00 – 22:00" },
    { dia: "Quarta-feira",  horas: "08:00 – 22:00" },
    { dia: "Quinta-feira",  horas: "08:00 – 22:00" },
    { dia: "Sexta-feira",   horas: "08:00 – 22:00" },
    { dia: "Sábado",        horas: "08:00 – 22:00" },
    { dia: "Domingo",       horas: "08:00 – 18:00" }
  ]
};

const ICONES = {
  whatsapp: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.2-.5-.5-1-1.1-1.4-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.6.6-.9 1.3-.9 2.1.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.2 3.7 1.6.7 2.2.8 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`
};

const $ = (seletor) => document.querySelector(seletor);

function escapar(texto) {
  return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function formatarPreco(valor) {
  return String(valor).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
}

function linkWhatsApp(mensagem) {
  const numero = CONFIG.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

function linkPedido(prato) {
  return linkWhatsApp(`Olá, gostaria de pedir o prato ${prato.nome} que custa ${formatarPreco(prato.preco)}.`);
}

function botaoPedido(prato, classeExtra = "") {
  return `<a class="botao botao-dourado ${classeExtra}" href="${linkPedido(prato)}" target="_blank" rel="noopener">${ICONES.whatsapp} Pedir pelo WhatsApp</a>`;
}

const IMAGEM_RESERVA = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e3eef8"/><circle cx="200" cy="130" r="55" fill="none" stroke="#c9a227" stroke-width="5"/><text x="200" y="230" text-anchor="middle" font-family="serif" font-size="20" fill="#7a5c0c">Foto em breve</text></svg>`);

function carregarImagem(img, caminhoLocal, urlPlaceholder) {
  img.onerror = () => {
    img.onerror = () => { img.onerror = null; img.src = IMAGEM_RESERVA; };
    img.src = urlPlaceholder;
  };
  img.src = caminhoLocal;
}

function ativarImagens(raiz = document) {
  raiz.querySelectorAll("img[data-local]").forEach((img) => {
    carregarImagem(img, img.dataset.local, img.dataset.placeholder);
  });
}

const LINKS = [
  { pagina: "inicio",   texto: "Início",    url: "index.html" },
  { pagina: "produtos", texto: "Cardápio",  url: "produtos.html" },
  { pagina: "sobre",    texto: "Sobre",     url: "sobre.html" },
  { pagina: "contacto", texto: "Contacto",  url: "contacto.html" }
];

function montarCabecalho() {
  const paginaAtual = document.body.dataset.pagina;
  const itens = LINKS.map((link) => {
    const ativo = link.pagina === paginaAtual ? 'aria-current="page"' : "";
    return `<li><a href="${link.url}" ${ativo}>${link.texto}</a></li>`;
  }).join("");

  $("#cabecalho").innerHTML = `
    <div class="contentor barra">
      <a class="logo" href="index.html">
        <span class="logo-simbolo" aria-hidden="true">${escapar(CONFIG.nome.charAt(0))}</span>
        <span>${escapar(CONFIG.nome)}</span>
      </a>
      <button class="botao-menu" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="navegacao">
        <span></span><span></span><span></span>
      </button>
      <nav id="navegacao" class="navegacao" aria-label="Navegação principal">
        <ul>${itens}</ul>
      </nav>
    </div>`;

  const botao = $(".botao-menu");
  const nav = $("#navegacao");
  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberta");
    botao.setAttribute("aria-expanded", aberto);
  });
}

function montarRodape() {
  $("#rodape").innerHTML = `
    <div class="contentor">
      <p class="rodape-nome">${escapar(CONFIG.nome)}</p>
      <p>${escapar(CONFIG.morada)}</p>
      <p>${escapar(CONFIG.telefone)}</p>
      <p class="rodape-direitos">© ${new Date().getFullYear()} ${escapar(CONFIG.nome)}. Todos os direitos reservados.</p>
    </div>`;
}

function montarBotaoFlutuante() {
  const link = document.createElement("a");
  link.className = "whatsapp-flutuante";
  link.href = linkWhatsApp("Olá, gostaria de fazer um pedido.");
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", "Falar connosco pelo WhatsApp");
  link.innerHTML = ICONES.whatsapp;
  document.body.appendChild(link);
}

function criarCartao(prato) {
  const url = `produto-detalhe.html?id=${prato.id}`;
  return `
    <article class="cartao">
      <a class="cartao-imagem" href="${url}" tabindex="-1" aria-hidden="true">
        <img data-local="${escapar(prato.imagemLocal)}" data-placeholder="${escapar(prato.imagemPlaceholder)}" alt="${escapar(prato.nome)}" loading="lazy">
      </a>
      <div class="cartao-corpo">
        <span class="etiqueta">${escapar(prato.categoria)}</span>
        <h3><a href="${url}">${escapar(prato.nome)}</a></h3>
        <p>${escapar(prato.descricao)}</p>
        <div class="cartao-linha">
          <strong class="preco">${formatarPreco(prato.preco)}</strong>
          <a class="ver-mais" href="${url}">Ver detalhes →</a>
        </div>
        ${botaoPedido(prato, "botao-largo")}
      </div>
    </article>`;
}

function mostrarPratos(elemento, pratos) {
  elemento.innerHTML = pratos.map(criarCartao).join("");
  ativarImagens(elemento);
}

/* =============================================================
   LÓGICA DO SLIDER ALEATÓRIO (NOVO)
   ============================================================= */
function iniciarSlider() {
  const track = $("#slider-destaques");
  if (!track) return; // Se não estivermos na página inicial, ignora

  // 1. Baralhar o menu (Algoritmo Fisher-Yates) para escolher aleatoriamente
  const menuBaralhado = [...MENU].sort(() => Math.random() - 0.5);
  // 2. Escolher 6 pratos aleatórios
  const pratosDestaque = menuBaralhado.slice(0, 6);

  // 3. Inserir os cartões no slide
  track.innerHTML = pratosDestaque.map(criarCartao).join("");
  ativarImagens(track);

  // 4. Lógica de movimentação (Auto-play)
  let index = 0;
  const total = pratosDestaque.length;
  
  function moverSlide() {
    // Calcula a largura do cartão (280px) + o espaço (24px gap)
    const cartaoLargura = window.innerWidth > 700 ? 344 : 304; 
    // Se chegar ao fim, volta para o início
    if (index >= total - 1)
