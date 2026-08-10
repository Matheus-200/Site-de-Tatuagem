# Site da Tatuadora — React + Vite

## Como rodar o projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 18 ou superior instalado

### Passos

```bash
# 1. Entre na pasta do projeto
cd tatuadora-site

# 2. Instale as dependências (só na primeira vez)
npm install

# 3. Rode o servidor local
npm run dev
```

Depois abra o navegador em: **http://localhost:5173**

---

## Estrutura de Pastas

```
tatuadora-site/
├── index.html                  ← template HTML principal
├── package.json                ← dependências do projeto
├── vite.config.js              ← configuração do Vite
│
├── public/
│   └── fotos/                  ← COLOQUE SUAS FOTOS AQUI
│       ├── hero-bg.jpg         ← foto de fundo da tela inicial
│       ├── tatuadora.jpg       ← sua foto profissional
│       ├── estilos/
│       │   ├── blackwork.jpg
│       │   ├── fineline.jpg
│       │   ├── colorido.jpg
│       │   └── desenhos.jpg
│       └── galeria/
│           ├── foto1.jpg
│           ├── foto2.jpg
│           └── ...
│
└── src/
    ├── config.js               ← ⭐ EDITE AQUI: nome, WhatsApp, textos, fotos
    ├── App.jsx                 ← monta todas as seções em ordem
    ├── main.jsx                ← ponto de entrada do React
    │
    ├── components/             ← um arquivo por seção do site
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── Portfolio.jsx
    │   ├── Galeria.jsx
    │   ├── Estilos.jsx
    │   ├── Avaliacoes.jsx
    │   ├── Contato.jsx
    │   └── Footer.jsx
    │
    └── styles/                 ← um CSS por componente
        ├── global.css
        ├── Header.css
        ├── Hero.css
        ├── Portfolio.css
        ├── Galeria.css
        ├── Estilos.css
        ├── Avaliacoes.css
        ├── Contato.css
        └── Footer.css
```

---

## Como personalizar

### 1. Seus dados (nome, WhatsApp, textos)
Abra **`src/config.js`** e edite as variáveis no topo do arquivo.  
É o único lugar que você precisa mexer para trocar nome, contato, bio e avaliações.

### 2. Adicionar fotos
Coloque os arquivos na pasta **`public/fotos/`** seguindo a estrutura acima.  
Os caminhos já estão configurados no `config.js`.

### 3. Adicionar fotos na galeria
Em `config.js`, na seção `galeria`, adicione um objeto:
```js
{ src: "/fotos/galeria/minha-foto.jpg", alt: "Descrição", categoria: "blackwork" }
```
Categorias disponíveis: `blackwork` | `fineline` | `colorido` | `desenhos`

---

## Gerar versão final para publicar

```bash
npm run build
```

Isso cria a pasta `dist/` com os arquivos prontos para hospedar em qualquer servidor.

---

## Publicar gratuitamente

- **Vercel** → [vercel.com](https://vercel.com) (arraste a pasta ou conecte o GitHub)
- **Netlify** → [netlify.com](https://netlify.com) (arraste a pasta `dist/`)
