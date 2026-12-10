/* =============================================================
   SCRIPT PRINCIPAL DO SITE
   (precisa que o ficheiro js/data.js seja carregado antes deste)
   -------------------------------------------------------------
   1. CONFIGURAÇÃO  <-- edita só esta parte
   2. Ícones
   3. Funções auxiliares (preço, WhatsApp)
   4. Imagens com fallback
   5. Cabeçalho, rodapé e botão flutuante
   6. Cartões dos pratos
   7. Lógica de cada página
   8. Arranque
   ============================================================= */


/* =============================================================
   1. CONFIGURAÇÃO DO RESTAURANTE
   ============================================================= */
const CONFIG = {
  nome: "Sabor Dourado",
  slogan: "Cozinha angolana com um toque de requinte",

  // Número do WhatsApp: código do país + número, SEM "+" e SEM espaços
  whatsapp: "244900000000",

  telefone: "+244 900 000 000",
  email: "contacto@exemplo.com",
  morada: "Rua de Exemplo, n.º 123, Luanda, Angola",

  // Texto que o Google Maps vai procurar (morada ou nome do local)
  mapaPesquisa: "Marginal de Luanda, Angola",

  // A ordem tem de começar na Segunda e acabar no Domingo
  horarios: [
    { dia: "Segunda-feira", horas: "11:00 – 22:00" },
    { dia: "Terça-feira",   horas: "11:00 – 22:00" },
    { dia: "Quarta-feira",  horas: "11:00 – 22:00" },
    { dia: "Quinta-feira",  horas: "11:00 – 22:00" },
    { dia: "Sexta-feira",   horas: "11:00 – 00:00" },
    { dia: "Sábado",        horas: "11:00 – 00:00" },
    { dia: "Domingo",       horas: "12:00 – 18:00" }
  ]
};


/* =============================================================
   2. ÍCONES (SVG) – herdam a cor do texto (currentColor)
   ============================================================= */
const ICONES = {
  whatsapp: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.2-.5-.5-1-1.1-1.4-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.6.6-.9 1.3-.9 2.1.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.2 3.7 1.6.7 2.2.8 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`
};


/* =============================================================
   3. FUNÇÕES AUXILIARES
   ============================================================= */

/* Atalho para encontrar um elemento */
const $ = (seletor) => document.querySelector(seletor);

/* Evita que aspas ou sinais como < > nos dados partam o HTML */
function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* 8500 -> "8.500 Kz" */
function formatarPreco(valor) {
  return String(valor).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
}

/* Monta um link wa.me com a mensagem já escrita */
function linkWhatsApp(mensagem) {
  const numero = CONFIG.whatsapp.replace(/\D/g, ""); // deixa só dígitos
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

/* Mensagem de pedido de um prato específico */
function linkPedido(prato) {
  return linkWhatsApp(
    `Olá, gostaria de pedir o prato ${prato.nome} que custa ${formatarPreco(prato.preco)}.`
  );
}

/* HTML do botão "Pedir pelo WhatsApp" */
function botaoPedido(prato, classeExtra = "") {
  return `
    <a class="botao botao-dourado ${classeExtra}" href="${linkPedido(prato)}"
       target="_blank" rel="noopener">
      ${ICONES.whatsapp} Pedir pelo WhatsApp
    </a>`;
}


/* =============================================================
   4. IMAGENS COM FALLBACK
   -------------------------------------------------------------
   1.º tenta a foto local (assets/...)
   2.º se der erro, usa o placeholder da internet
   3.º se também falhar (sem internet), usa um desenho simples
   ============================================================= */
const IMAGEM_RESERVA =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#e3eef8"/>
      <circle cx="200" cy="130" r="55" fill="none" stroke="#c9a227" stroke-width="5"/>
      <circle cx="200" cy="130" r="33" fill="none" stroke="#c9a227" stroke-width="2"/>
      <text x="200" y="230" text-anchor="middle" font-family="serif"
            font-size="20" fill="#7a5c0c">Foto em breve</text>
    </svg>`);

function carregarImagem(img, caminhoLocal, urlPlaceholder) {
  // O onerror é definido ANTES do src, para nenhum erro escapar
  img.onerror = () => {
    img.onerror = () => {
      img.onerror = null; // impede um ciclo infinito
      img.src = IMAGEM_RESERVA;
    };
    img.src = urlPlaceholder;
  };
  img.src = caminhoLocal;
}

/* Ativa todas as <img data-local="..." data-placeholder="..."> */
function ativarImagens(raiz = document) {
  raiz.querySelectorAll("img[data-local]").forEach((img) => {
    carregarImagem(img, img.dataset.local, img.dataset.placeholder);
  });
}


/* =============================================================
   5. CABEÇALHO, RODAPÉ E BOTÃO FLUTUANTE
   Escritos aqui uma única vez e usados em todas as páginas.
   ============================================================= */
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
      <button class="botao-menu" type="button" aria-label="Abrir menu"
              aria-expanded="false" aria-controls="navegacao">
        <span></span><span></span><span></span>
      </button>
      <nav id="navegacao" class="navegacao" aria-label="Navegação principal">
        <ul>${itens}</ul>
      </nav>
    </div>`;

  // Abrir / fechar o menu no telemóvel
  const botao = $(".botao-menu");
  const nav = $("#navegacao");
  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberta");
    botao.setAttribute("aria-expanded", aberto);
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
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


/* =============================================================
   6. CARTÕES DOS PRATOS
   ============================================================= */
function criarCartao(prato) {
  const url = `produto-detalhe.html?id=${prato.id}`;
  return `
    <article class="cartao">
      <a class="cartao-imagem" href="${url}" tabindex="-1" aria-hidden="true">
        <img data-local="${escapar(prato.imagemLocal)}"
             data-placeholder="${escapar(prato.imagemPlaceholder)}"
             alt="${escapar(prato.nome)}" loading="lazy">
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
   7. LÓGICA DE CADA PÁGINA
   ============================================================= */

/* ---------- Página inicial ---------- */
function iniciarInicio() {
  mostrarPratos($("#destaques"), MENU.filter((prato) => prato.destaque));
}

/* ---------- Cardápio com filtros ---------- */
function iniciarProdutos() {
  const filtros = $("#filtros");
  const grelha = $("#grelha-menu");
  const contagem = $("#contagem");
  const opcoes = ["Todos", ...CATEGORIAS];

  filtros.innerHTML = opcoes
    .map((c) => `<button type="button" class="filtro" data-categoria="${c}">${c}</button>`)
    .join("");

  function filtrar(categoria) {
    const lista = categoria === "Todos"
      ? MENU
      : MENU.filter((prato) => prato.categoria === categoria);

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
    // Guarda o filtro no endereço, para o botão "voltar" o recordar
    const query = categoria === "Todos" ? "" : `?categoria=${encodeURIComponent(categoria)}`;
    history.replaceState(null, "", location.pathname + query);
  });

  // Permite abrir já filtrado: produtos.html?categoria=Bebidas
  const pedida = new URLSearchParams(location.search).get("categoria");
  filtrar(opcoes.includes(pedida) ? pedida : "Todos");
}

/* ---------- Detalhe do prato ( ?id=3 ) ---------- */
function iniciarDetalhe() {
  const zona = $("#detalhe");
  const id = Number(new URLSearchParams(location.search).get("id"));
  const prato = MENU.find((p) => p.id === id);

  if (!prato) {
    zona.innerHTML = `
      <div class="vazio">
        <h1>Prato não encontrado</h1>
        <p>Este prato já não está disponível ou o endereço está incorreto.</p>
        <a class="botao botao-dourado" href="produtos.html">Ver o cardápio</a>
      </div>`;
    $("#seccao-relacionados").hidden = true;
    return;
  }

  document.title = `${prato.nome} | ${CONFIG.nome}`;

  zona.innerHTML = `
    <a class="voltar" href="produtos.html">← Voltar ao cardápio</a>
    <div class="detalhe-grelha">
      <div class="detalhe-imagem">
        <img data-local="${escapar(prato.imagemLocal)}"
             data-placeholder="${escapar(prato.imagemPlaceholder)}"
             alt="${escapar(prato.nome)}">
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

  // Sugestões da mesma categoria (no máximo 3)
  const relacionados = MENU
    .filter((p) => p.categoria === prato.categoria && p.id !== prato.id)
    .slice(0, 3);

  if (relacionados.length) {
    mostrarPratos($("#relacionados"), relacionados);
  } else {
    $("#seccao-relacionados").hidden = true;
  }
}

/* ---------- Contacto ---------- */
function iniciarContacto() {
  const telefone = $("#info-telefone");
  telefone.textContent = CONFIG.telefone;
  telefone.href = `tel:${CONFIG.telefone.replace(/\s/g, "")}`;

  const email = $("#info-email");
  email.textContent = CONFIG.email;
  email.href = `mailto:${CONFIG.email}`;

  $("#info-morada").textContent = CONFIG.morada;

  // getDay(): 0 = Domingo. Convertemos para 0 = Segunda
  const hoje = (new Date().getDay() + 6) % 7;
  $("#horarios").innerHTML = CONFIG.horarios
    .map((h, indice) => `
      <tr class="${indice === hoje ? "hoje" : ""}">
        <th scope="row">${h.dia}${indice === hoje ? " (hoje)" : ""}</th>
        <td>${h.horas}</td>
      </tr>`)
    .join("");

  // Mapa do Google (não precisa de chave de API)
  const destino = encodeURIComponent(CONFIG.mapaPesquisa);
  $("#mapa").src = `https://www.google.com/maps?q=${destino}&output=embed`;
  $("#abrir-mapa").href = `https://www.google.com/maps/search/?api=1&query=${destino}`;

  $("#contacto-whatsapp").href = linkWhatsApp("Olá, gostaria de obter informações.");
}


/* =============================================================
   8. ARRANQUE
   Cada página indica quem é em <body data-pagina="...">
   ============================================================= */
document.addEventListener("DOMContentLoaded", () => {
  montarCabecalho();
  montarRodape();
  montarBotaoFlutuante();
  ativarImagens(); // imagens escritas diretamente no HTML (capa, sobre)

  const paginas = {
    inicio: iniciarInicio,
    produtos: iniciarProdutos,
    detalhe: iniciarDetalhe,
    contacto: iniciarContacto
  };
  paginas[document.body.dataset.pagina]?.();
});
