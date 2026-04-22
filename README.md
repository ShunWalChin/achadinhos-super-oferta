# Achadinhos Super Ofertas

Link-in-bio estatica, mobile-first, com visual glassmorphism, busca interna em tempo real, botoes por marketplace e selos exclusivos por card. Construida com HTML5, CSS3 e JavaScript puro — sem framework, sem build step.

---

## Demo

> Abra `index.html` diretamente no navegador ou hospede em qualquer servidor estatico (Netlify, Vercel, GitHub Pages, etc.).

---

## Estrutura do projeto

```
achadinhos-super-oferta/
├── index.html                  # Estrutura base da pagina
├── style.css                   # Tema visual, responsividade e micro-interacoes
├── script.js                   # Renderizacao, busca, cards, selos e animacoes
├── assets/
│   ├── data/
│   │   ├── site-content.js     # Arquivo principal de conteudo (edite aqui)
│   │   └── offers.template.json  # Template para novas ofertas
│   ├── icons/
│   │   └── favicon.svg
│   └── img/
│       ├── backgrounds/        # Mesh de fundo do hero
│       ├── brands/             # Logos de parceiros (placeholders)
│       ├── logos/              # Logo do Grupo Wal
│       ├── og/                 # Imagem de compartilhamento social
│       ├── products/           # Fotos dos produtos (placeholders)
│       ├── profile/            # Foto de perfil (placeholder)
│       └── social/             # Icones de redes sociais
├── docs/
│   ├── MANUAL-DE-PERSONALIZACAO.md   # Guia completo de customizacao
│   ├── ASSETS.md                     # Gestao de assets
│   ├── BOTOES-POR-LOJA.md            # Configuracao de botoes por marketplace
│   ├── EDITAR-CONTEXTO-DO-SITE.md    # Como editar o conteudo
│   ├── HOSPEDAGEM-DE-TESTE.md        # Como hospedar para teste
│   ├── SISTEMA-DE-CONTENT.md         # Arquitetura do sistema de conteudo
│   └── RELATORIO-FINAL.md            # Relatorio de status do projeto
└── releases/
    ├── Achadinhos_SITE_Linkbio_TESTE_FINAL.zip
    └── archive/                # Versoes anteriores (v01 a v06)
```

---

## Tecnologias

| Camada     | Tecnologia                                           |
|------------|------------------------------------------------------|
| Markup     | HTML5 semantico com ARIA                             |
| Estilo     | CSS3 (Grid, Flexbox, CSS Variables, Glassmorphism)   |
| Script     | JavaScript ES2020+ (Vanilla, sem dependencias)       |
| Animacoes  | GSAP 3.12.7 via CDN (com fallback seguro)            |
| Fontes     | Google Fonts — Poppins 400/500/600/700/800           |

---

## Funcionalidades

- **Hero dinamico** — perfil, stats, bio e acoes rapidas editaveis via `site-content.js`
- **26 cards de ofertas** com imagem, descricao, categoria e selos exclusivos
- **Selos por card** — `diamante`, `ouro`, `prata`, `hot-sale` com animacao GSAP
- **Busca em tempo real** — filtra por nome, loja, categoria, subcategoria e pilar simultaneamente
- **Botoes por marketplace** — Mercado Livre, Amazon, Shopee e Outro (estilizados individualmente)
- **Footer institucional** — links de outros negocios do grupo e redes sociais
- **Parallax de fundo** via `pointermove` com `requestAnimationFrame`
- **Tilt 3D nos cards** so para dispositivos com cursor fino (hover)
- **Fallback de imagens** — substitui automaticamente imagens quebradas
- **Respeita `prefers-reduced-motion`** — desativa animacoes para usuarios sensiveis
- **Mobile-first** — breakpoints em 820px, 640px e 480px

---

## Edicao rapida de conteudo

Todo o conteudo vivo esta em um unico arquivo:

```
assets/data/site-content.js
```

### Adicionar uma nova oferta

Copie o bloco abaixo e adicione ao array `offers` em `site-content.js`:

```js
{
    id: 27,
    selo: 'hot-sale',       // 'diamante' | 'ouro' | 'prata' | 'hot-sale' | omitir
    pilar: 'Video',          // Video | Audio | Iluminacao | Suporte
    subcategoria: 'Cameras Mirrorless',
    categoria: 'TOP',        // 'TOP' | 'CxB 1' | 'CxB 2' | 'CxB 3'
    titulo: 'Nome do produto',
    descricao: 'Descricao curta e direta do diferencial.',
    imagem: 'assets/img/products/product-01-placeholder.svg',
    botoes: [
        { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://...' },
        { tipo: 'amazon',       label: 'Ver na Amazon',        url: 'https://...' },
        { tipo: 'shopee',       label: 'Ver na Shopee',        url: 'https://...' },
        { tipo: 'outro',        label: 'Ver em outra loja',    url: 'https://...' }
    ]
}
```

### Editar hero, busca ou rodape

Edite as secoes `hero`, `section`, `search` e `footer` dentro de `window.SITE_CONTENT` no mesmo arquivo.

---

## Arquitetura de scripts

```
DOMContentLoaded
    └── iniciarPagina()
            ├── obterConteudo()          → lê window.SITE_CONTENT ou usa fallback
            ├── atualizarMetadados()     → atualiza <title> e <meta>
            ├── renderizarHero()         → injeta hero no DOM
            ├── renderizarSecao()        → injeta cabecalho da vitrine
            ├── renderizarCabecalhoDaBusca()
            ├── renderizarRodape()
            ├── aplicarBuscaEAtualizarInterface()
            │       ├── buscarOfertas()          → filtra array em memoria
            │       ├── renderizarOfertas()      → substitui innerHTML
            │       ├── ativarFallbackDeImagens()
            │       ├── iniciarTiltNosCards()
            │       └── iniciarAnimacoesDosSelos()
            ├── vincularEventosDaBusca()  → input + clear
            ├── iniciarParallaxDeFundo()  → pointermove com rAF
            └── iniciarAnimacoesGsap()    → timeline de entrada + orbs
```

---

## Hospedagem

O projeto e 100% estatico. Opcoes recomendadas:

| Plataforma    | Como hospedar                                                                 |
|---------------|-------------------------------------------------------------------------------|
| **Netlify**   | Arraste a pasta do projeto em [netlify.com/drop](https://netlify.com/drop)    |
| **Vercel**    | `vercel --prod` na raiz do projeto                                            |
| **GitHub Pages** | Ative Pages no repositorio (branch `main`, pasta `/`)                    |
| **Local**     | Abra `index.html` direto no Chrome/Firefox                                   |

---

## Pendencias de producao

Antes de ir ao ar publicamente, substitua:

- [ ] `assets/img/profile/wal-profile-placeholder.svg` → foto real de perfil
- [ ] `assets/img/products/product-0*.svg` → fotos reais dos produtos
- [ ] `assets/img/og/social-share-placeholder.svg` → imagem real para compartilhamento (1200×630px)
- [ ] Links genericos `amazon.com.br`, `shopee.com.br` → links diretos dos produtos
- [ ] Stats do hero (`4 posts`, `637 seguidores`) → valores atuais
- [ ] `<link rel="canonical">` em `index.html` → URL definitiva do site

---

## Documentacao adicional

| Documento | Descricao |
|-----------|-----------|
| [`docs/MANUAL-DE-PERSONALIZACAO.md`](docs/MANUAL-DE-PERSONALIZACAO.md) | Guia completo de customizacao visual e de conteudo |
| [`docs/BOTOES-POR-LOJA.md`](docs/BOTOES-POR-LOJA.md) | Como configurar botoes por marketplace |
| [`docs/ASSETS.md`](docs/ASSETS.md) | Gestao e troca de assets graficos |
| [`docs/HOSPEDAGEM-DE-TESTE.md`](docs/HOSPEDAGEM-DE-TESTE.md) | Como hospedar para testes rapidos |
| [`docs/SISTEMA-DE-CONTENT.md`](docs/SISTEMA-DE-CONTENT.md) | Arquitetura do sistema de conteudo |

---

## Licenca

Projeto privado — Grupo Wal de Negocios. Todos os direitos reservados.
