# Cardápio Digital — Sabor Dourado

Site em HTML, CSS e JavaScript puros. Não precisa de instalação.

## Estrutura de pastas

```
restaurante/
├── index.html              Boas-vindas
├── produtos.html           Cardápio com filtros
├── produto-detalhe.html    Detalhe do prato (?id=3)
├── sobre.html              História
├── contacto.html           Contactos, horários e mapa
├── LEIA-ME.md              Este guia
├── css/
│   └── style.css
├── js/
│   ├── data.js             Lista de pratos
│   └── script.js           Configuração e lógica
└── assets/                 As tuas fotos
```

## 1. Abrir no computador

Abre a pasta `restaurante` no VS Code e faz duplo clique no `index.html`,
ou usa a extensão **Live Server** (botão "Go Live").

## 2. Configurar o restaurante

No início de `js/script.js`, no objeto `CONFIG`:

| Campo          | O que é                                             |
|----------------|-----------------------------------------------------|
| `whatsapp`     | Código do país + número, sem `+` nem espaços (`2449XXXXXXXX`) |
| `telefone`     | Telefone mostrado no site                           |
| `email`        | E-mail de contacto                                  |
| `morada`       | Morada mostrada no site                             |
| `mapaPesquisa` | O que o Google Maps procura (também aceita coordenadas `latitude,longitude`) |
| `horarios`     | Horário de Segunda a Domingo                        |

**Antes de publicar, troca todos os dados de exemplo.** O número `244900000000`
é fictício.

### Mudar o nome do restaurante

O cabeçalho e o rodapé usam `CONFIG.nome`. O nome aparece também escrito
nos ficheiros HTML (título, descrição, capa e texto "Sobre"). No VS Code usa
`Ctrl + Shift + H`, procura `Sabor Dourado` e substitui em todos os ficheiros.

## 3. Fotografias

Copia as fotos para `assets/` com os nomes `imagem1.png` … `imagem10.png`.
Não precisas de alterar código. Para cada imagem o site tenta, por ordem:

1. a tua foto (`imagemLocal`);
2. o link da internet (`imagemPlaceholder`);
3. um desenho "Foto em breve", caso não haja internet.

Se uma foto não aparecer, confirma o nome exato (maiúsculas contam quando o
site está publicado: `Imagem1.PNG` não é o mesmo que `imagem1.png`).

## 4. Adicionar um prato

Em `js/data.js`, copia um bloco `{ ... }`, cola-o no fim da lista (separado por
uma vírgula) e muda os valores. O `id` tem de ser único.

```js
{
  id: 11,
  nome: "Nome do prato",
  categoria: "Entradas",
  preco: 4000,
  descricao: "Frase curta.",
  descricaoCompleta: "Texto maior.",
  ingredientes: ["Ingrediente 1", "Ingrediente 2"],
  tempo: "20 min",
  destaque: false,
  imagemLocal: "assets/imagem11.png",
  imagemPlaceholder: unsplash("photo-1546069901-ba9599a7e63c")
}
```

## 5. Publicar e criar o QR Code

O QR Code precisa de um endereço na internet; um ficheiro no teu computador
não abre no telemóvel do cliente.

1. Publica a pasta num alojamento de sites estáticos, por exemplo
   **Netlify**, **GitHub Pages** ou **Cloudflare Pages**.
2. Copia o endereço do cardápio, terminado em `/produtos.html`.
3. Cola-o num gerador de QR Code e descarrega a imagem em alta resolução.
   Prefere um QR Code "estático", que não depende da empresa que o gerou.
4. Imprime com pelo menos 3 × 3 cm e testa com dois telemóveis antes de
   colocar nas mesas.

Se mudares o endereço do site, terás de imprimir um novo QR Code. Mudar
pratos, preços ou fotos não obriga a isso.
