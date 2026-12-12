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
    if (index >= total - 1) index = 0; 
    else index++;

    track.style.transform = `translateX(-${index * cartaoLargura}px)`;
  }

  // Muda de slide a cada 3.5 segundos
  let autoPlay = setInterval(moverSlide, 3500);

  // Controlo manual (botões)
  document.querySelectorAll(".slider-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      clearInterval(autoPlay); // Pausa o auto-play ao clicar
      const direcao = Number(e.currentTarget.dataset.direcao);
      const cartaoLargura = window.innerWidth > 700 ? 344 : 304;

      index += direcao;
      if (index < 0) index = total - 1;
      if (index >= total) index = 0;

      track.style.transform = `translateX(-${index * cartaoLargura}px)`;
      
      // Retoma o auto-play após 5 segundos de inatividade
      setTimeout(() => { autoPlay = setInterval(moverSlide, 3500); }, 5000);
    });
  });
}

/* =============================================================
   LÓGICA DE CADA PÁGINA
   ============================================================= */
function iniciarInicio() {
  iniciarSlider(); // Chama a nova função do slider
}

function iniciarProdutos() {
  const filtros = $("#filtros");
  const grelha = $("#grelha-menu");
  const contagem = $("#contagem");
  const opcoes = ["Todos", ...CATEGORIAS];

  filtros.innerHTML = opcoes.map((c) => `<button type="button" class="filtro" data-categoria="${c}">${c}</button>`).join("");

  function filtrar(categoria) {
    const lista = categoria === "Todos" ? MENU : MENU.filter((prato) => prato.categoria === categoria);
    mostrarPratos(grelha, lista);
    contagem.textContent = lista.length === 1 ? "1 opção" : `${lista.length} opções`;
    filtros.querySelectorAll(".filtro").forEach((botao) => {
      botao.setAttribute("aria-pressed", botao.dataset.categoria === categoria);
    });
  }

  filtros.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".filtro");
    if (!botao) return;
    const categoria = botao.dataset.categoria;
    filtrar(categoria);
    const query = categoria === "Todos" ? "" : `?categoria=${encodeURIComponent(categoria)}`;
    history.replaceState(null, "", location.pathname + query);
  });

  const pedida = new URLSearchParams(location.search).get("categoria");
  filtrar(opcoes.includes(pedida) ? pedida : "Todos");
}

function iniciarDetalhe() {
  const zona = $("#detalhe");
  const id = Number(new URLSearchParams(location.search).get("id"));
  const prato = MENU.find((p) => p.id === id);

  if (!prato) {
    zona.innerHTML = `<div class="vazio"><h1>Prato não encontrado</h1><p>Este prato já não está disponível ou o endereço está incorreto.</p><a class="botao botao-dourado" href="produtos.html">Ver o cardápio</a></div>`;
    $("#seccao-relacionados").hidden = true;
    return;
  }

  document.title = `${prato.nome} | ${CONFIG.nome}`;

  zona.innerHTML = `
    <a class="voltar" href="produtos.html">← Voltar ao cardápio</a>
    <div class="detalhe-grelha">
      <div class="detalhe-imagem">
        <img data-local="${escapar(prato.imagemLocal)}" data-placeholder="${escapar(prato.imagemPlaceholder)}" alt="${escapar(prato.nome)}">
      </div>
      <div>
        <span class="etiqueta">${escapar(prato.categoria)}</span>
        <h1>${escapar(prato.nome)}</h1>
        <p class="preco preco-grande">${formatarPreco(prato.preco)}</p>
        <p>${escapar(prato.descricaoCompleta || prato.descricao)}</p>
        <h2 class="subtitulo">Ingredientes</h2>
        <ul class="ingredientes">
          ${(prato.ingredientes || []).map((i) => `<li>${escapar(i)}</li>`).join("")}
        </ul>
        <p class="tempo">Tempo de preparação: <strong>${escapar(prato.tempo)}</strong></p>
        ${botaoPedido(prato, "botao-largo")}
      </div>
    </div>`;
  ativarImagens(zona);

  const relacionados = MENU.filter((p) => p.categoria === prato.categoria && p.id !== prato.id).slice(0, 3);
  if (relacionados.length) mostrarPratos($("#relacionados"), relacionados);
  else $("#seccao-relacionados").hidden = true;
}

function iniciarContacto() {
  const telefone = $("#info-telefone");
  telefone.textContent = CONFIG.telefone;
  telefone.href = `tel:${CONFIG.telefone.replace(/\s/g, "")}`;

  const email = $("#info-email");
  email.textContent = CONFIG.email;
  email.href = `mailto:${CONFIG.email}`;

  $("#info-morada").textContent = CONFIG.morada;

  const hoje = (new Date().getDay() + 6) % 7;
  $("#horarios").innerHTML = CONFIG.horarios.map((h, indice) => `
      <tr class="${indice === hoje ? "hoje" : ""}">
        <th scope="row">${h.dia}${indice === hoje ? " (hoje)" : ""}</th>
        <td>${h.horas}</td>
      </tr>`).join("");

  const destino = encodeURIComponent(CONFIG.mapaPesquisa);
  $("#mapa").src = `https://www.google.com/maps?q=${destino}&output=embed`;
  $("#abrir-mapa").href = `https://www.google.com/maps/search/?api=1&query=${destino}`;
  $("#contacto-whatsapp").href = linkWhatsApp("Olá, gostaria de obter informações.");
}

document.addEventListener("DOMContentLoaded", () => {
  montarCabecalho();
  montarRodape();
  montarBotaoFlutuante();
  ativarImagens();

  const paginas = {
    inicio: iniciarInicio,
    produtos: iniciarProdutos,
    detalhe: iniciarDetalhe,
    contacto: iniciarContacto
  };
  paginas[document.body.dataset.pagina]?.();
});
