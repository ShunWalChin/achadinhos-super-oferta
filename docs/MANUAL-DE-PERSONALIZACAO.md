# Manual de Personalizacao do Site

## Visao geral

Este projeto foi estruturado para que a maior parte da personalizacao aconteca sem mexer no HTML principal.

Arquivos principais:

- `index.html`: estrutura fixa da pagina
- `style.css`: visual, espacamentos, tamanhos, responsividade e animacoes
- `script.js`: renderizacao da pagina, busca, cards, selos e comportamento dinamico
- `assets/data/site-content.js`: conteudo editavel do site

Regra pratica:

- para trocar textos, links, botoes, cards e dados do perfil: edite `assets/data/site-content.js`
- para trocar visual, fontes visuais, tamanhos e espacamentos: edite `style.css`
- para trocar estrutura da pagina: edite `index.html`
- para alterar logica da busca, renderizacao e interacoes: edite `script.js`

---

## Onde editar cada parte do site

### 1. SEO e informacoes basicas da pagina

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
site: {
    title: 'Titulo da aba do navegador',
    description: 'Descricao do site para buscadores e compartilhamento',
    themeColor: '#160f33'
}
```

O que controla:
- titulo da aba
- meta description
- cor tema do navegador em mobile

---

### 2. Topo do perfil

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
hero: {
    eyebrow: 'achadinhos_super.ofertas',
    status: 'Criador(a) de conteudo digital',
    profileImage: 'assets/img/profile/wal-profile-placeholder.svg',
    profileAlt: 'Perfil Achadinhos Super Ofertas',
    name: 'Achadinhos Super Ofertas',
    subtitle: 'Ofertas imperdiveis | Achados Shopee / Amazon / ML',
    focusLabel: 'Destaque do Perfil',
    focusTitle: 'Compre com descontos exclusivos',
    focusText: 'Ative as notificacoes para nao perder nenhuma oferta e acompanhe os melhores achados do dia.'
}
```

O que cada campo faz:
- `eyebrow`: pequeno selo superior esquerdo
- `status`: selo superior direito
- `profileImage`: imagem do perfil
- `profileAlt`: texto alternativo da imagem
- `name`: nome principal grande
- `subtitle`: subtitulo abaixo do nome
- `focusLabel`: legenda do card de destaque lateral
- `focusTitle`: titulo do card de destaque lateral
- `focusText`: descricao do card de destaque lateral

---

### 3. Bio do perfil

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
bio: [
    'Linha 1 da bio.',
    'Linha 2 da bio.'
]
```

Como funciona:
- cada item do array vira um paragrafo dentro da bio
- voce pode usar 1, 2 ou 3 linhas, mas o ideal e manter 2 linhas curtas

Recomendacao:
- 45 a 90 caracteres por linha para nao pesar visualmente

---

### 4. Botoes rapidos do topo

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
quickActions: [
    {
        variant: 'primary',
        label: 'Ver no Instagram',
        value: '@seu_perfil',
        url: 'https://instagram.com/seu_perfil'
    },
    {
        variant: 'secondary',
        label: 'Ative as notificacoes',
        value: 'Nao perca nenhuma oferta',
        url: 'https://instagram.com/seu_perfil'
    }
]
```

Campos:
- `variant`: `primary` ou `secondary`
- `label`: texto pequeno
- `value`: texto principal do botao
- `url`: link do botao

---

### 5. Numeros do perfil

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
stats: [
    { value: '4 posts', label: 'conteudo publicado' },
    { value: '637 seguidores', label: 'comunidade atual' },
    { value: '696 seguindo', label: 'curadoria ativa' }
]
```

Campos:
- `value`: numero ou destaque principal
- `label`: explicacao curta abaixo

---

### 6. Cabecalho da vitrine

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
section: {
    kicker: 'Achados atualizados',
    title: 'Vitrine de ofertas do perfil',
    note: 'Texto de apoio da secao.',
    chipLabel: 'Sistema vivo',
    chipValue: 'Vitrine dinamica por busca'
}
```

O que controla:
- titulo principal da area de cards
- texto de apoio
- card-resumo da secao

---

### 7. Busca interna

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
search: {
    kicker: 'Busca inteligente',
    title: 'Encontre um achado em segundos',
    note: 'Explique como usar a busca.',
    placeholder: 'Ex.: iPhone, Amazon, microfone, Shopee',
    resultsLabel: 'Resultados visiveis',
    clearLabel: 'Limpar'
}
```

O que controla:
- titulo da busca
- texto de apoio
- placeholder do campo
- rótulo do contador
- texto do botao limpar

Como a busca funciona hoje:
- procura por `pilar`
- procura por `subcategoria`
- procura por `categoria`
- procura por `titulo`
- procura por `descricao`
- procura tambem pelos tipos e labels dos botoes de loja

Isso significa que buscar por `amazon`, `microfone`, `smartphones`, `TOP` ou parte do nome do produto funciona.

---

## Como editar a lista de cards

Arquivo:
- `assets/data/site-content.js`

Bloco:
- `offers: []`

Cada card segue este formato:
```js
{
    id: 27,
    selo: 'diamante',
    pilar: 'Video',
    subcategoria: 'Cameras Mirrorless',
    categoria: 'TOP',
    titulo: 'Nome do produto',
    descricao: 'Descricao curta do produto.',
    imagem: 'assets/img/products/product-01-placeholder.svg',
    botoes: [
        { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://seu-link.com' },
        { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://seu-link.com' },
        { tipo: 'shopee', label: 'Ver na Shopee', url: 'https://seu-link.com' },
        { tipo: 'outro', label: 'Ver em outra loja', url: 'https://seu-link.com' }
    ]
}
```

### Campos do card

- `id`: numero unico. Nunca repita.
- `selo`: opcional. Valores validos:
  - `diamante`
  - `ouro`
  - `prata`
  - `hot-sale`
- `pilar`: grupo principal do produto
- `subcategoria`: classificacao menor do item
- `categoria`: destaque comercial, como `TOP`, `CxB 1`, `CxB 2`
- `titulo`: nome do produto
- `descricao`: resumo curto do item
- `imagem`: caminho local da imagem
- `botoes`: lista de links por loja

### Regras dos botoes

Cada card pode ter 1 ou mais botoes.

Tipos validos:
- `mercadolivre`
- `amazon`
- `shopee`
- `outro`

Cada botao precisa de:
- `tipo`
- `label`
- `url`

### Exemplo com 1 botao
```js
botoes: [
    { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://seu-link.com' }
]
```

### Exemplo com 4 botoes
```js
botoes: [
    { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://seu-link.com' },
    { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://seu-link.com' },
    { tipo: 'shopee', label: 'Ver na Shopee', url: 'https://seu-link.com' },
    { tipo: 'outro', label: 'Ver em outra loja', url: 'https://seu-link.com' }
]
```

---

## Como melhorar a lista de cards

### 1. Padrao de qualidade do titulo

Recomendado:
- entre 18 e 45 caracteres
- use nome comercial claro
- evite nomes muito tecnicos se o publico for geral

Bom exemplo:
- `DJI Mic 2`
- `Galaxy S25 Ultra`

Evite:
- titulos longos demais com especificacoes completas

### 2. Padrao de qualidade da descricao

Recomendado:
- entre 55 e 130 caracteres
- foco em 1 beneficio principal
- linguagem curta e de venda

Bom exemplo:
- `Gravacao interna de 32-bit Float e cancelamento de ruido por IA.`

### 3. Melhor ordem dos cards

Sugestao editorial:
1. abrir com 1 item muito forte
2. logo depois trazer 2 ou 3 custo-beneficio
3. alternar categorias para nao cansar
4. colocar produtos quentes com selo perto do topo
5. deixar itens menos estrategicos no meio ou final

### 4. Quando usar selo

Use selo apenas quando realmente houver motivo.

Sugestao:
- `diamante`: vitrine principal, item premium ou hero product
- `ouro`: produto forte e desejado
- `prata`: bom destaque secundario
- `hot-sale`: promocao ativa, urgencia ou achado quente

---

## Imagens: onde trocar e quais tamanhos usar

### Foto de perfil

Pasta:
- `assets/img/profile/`

Arquivo atual:
- `assets/img/profile/wal-profile-placeholder.svg`

Tamanho exibido no layout:
- desktop: `120 x 120 px`
- mobile: `100 x 100 px`

Recomendacao de arquivo:
- minimo: `400 x 400 px`
- ideal: `800 x 800 px`
- formato: `.jpg`, `.png` ou `.webp`
- proporcao: `1:1`

Dica:
- mantenha a area principal da foto centralizada, porque a imagem usa `object-fit: cover`

### Imagens dos produtos

Pasta:
- `assets/img/products/`

Tamanho exibido no layout:
- desktop: `92 x 92 px`
- mobile: `72 x 72 px`

Recomendacao de arquivo:
- minimo: `300 x 300 px`
- ideal: `800 x 800 px`
- formato: `.jpg`, `.png` ou `.webp`
- proporcao recomendada: `1:1`

Dica:
- use imagens limpas, com fundo neutro ou bem recortadas
- quanto mais quadrada e central, melhor o corte no card

### Favicon

Pasta:
- `assets/icons/`

Arquivo atual:
- `assets/icons/favicon.svg`

Recomendacao:
- manter em SVG ou usar PNG com pelo menos `512 x 512 px`

---

## Tamanhos de texto importantes no layout

Estes tamanhos estao no `style.css`.

### Hero principal
- `h1`: `clamp(2rem, 7vw, 3.8rem)`
- subtitulo: herdado de texto base, visualmente medio

### Cabecalhos de secao
- titulo da vitrine e da busca: `clamp(1.45rem, 5vw, 2.2rem)`

### Chips pequenos e selos pequenos
- eyebrow, status, badges, subcategorias: `0.68rem`

### Campo de busca
- texto digitado: `0.98rem`
- botao limpar: `0.72rem`

### Cards
- titulo do card: `1.05rem`
- descricao: tamanho visual de texto corrido com boa leitura
- botoes das lojas: `0.72rem`

### Rodape institucional
- titulo do card institucional final: `clamp(1.3rem, 4vw, 2rem)`

---

## Dimensoes e espacamentos importantes

### Largura da pagina
- container principal: `min(100%, 820px)`

### Cards de produto
- padding desktop: `1rem`
- gap interno: `1rem`
- gap entre cards: `1rem`

### Busca
- campo de busca: altura minima `62px`
- botao limpar: padding `0.62rem 0.85rem`

### Card institucional final
- margem superior do bloco final: `2.35rem`
- espacamento extra abaixo da lista de cards: `2rem`

Isso garante que o bloco final nao encoste nos cards de produto.

---

## Onde mexer no visual

Arquivo:
- `style.css`

### Cores principais
No topo do arquivo:
```css
:root {
    --primary: #87f5ff;
    --secondary: #a78bfa;
    --highlight: #ffd86f;
    --text-main: #f5f7ff;
    --text-soft: #c8d1f5;
}
```

Se quiser mudar a identidade visual, comece por aqui.

### Buscar por estas classes

- `.hero-panel`: topo completo
- `.profile-img`: foto do perfil
- `.search-panel`: bloco da busca
- `.search-input`: campo de busca
- `.card`: card de produto
- `.card-img`: imagem do produto
- `.store-button`: botoes das lojas
- `.selo-card`: selos especiais
- `.main-footer`: bloco final
- `.business-spotlight`: card institucional especial

---

## Onde mexer na logica do site

Arquivo:
- `script.js`

Funcoes principais:
- `renderizarHero()`: monta o topo
- `renderizarSecao()`: monta o cabecalho da vitrine
- `renderizarCabecalhoDaBusca()`: monta o bloco da busca
- `buscarOfertas()`: faz a busca em tempo real
- `criarCard()`: monta cada card
- `renderizarBotoesDaOferta()`: monta os botoes de loja
- `renderizarSeloDaOferta()`: monta o selo especial
- `renderizarRodape()`: monta o card institucional final e redes sociais
- `iniciarAnimacoesGsap()`: controla as animacoes de entrada

Regra pratica:
- se voce quer mudar conteudo: mexa em `site-content.js`
- se voce quer mudar estilo: mexa em `style.css`
- so mexa em `script.js` se quiser mudar comportamento do site

---

## Como trocar a foto de perfil

1. Coloque sua nova imagem em `assets/img/profile/`
2. Exemplo: `assets/img/profile/foto-oficial.jpg`
3. Abra `assets/data/site-content.js`
4. Troque:
```js
profileImage: 'assets/img/profile/wal-profile-placeholder.svg'
```
por:
```js
profileImage: 'assets/img/profile/foto-oficial.jpg'
```
5. Salve e recarregue o navegador

---

## Como adicionar um novo card

1. Abra `assets/data/site-content.js`
2. Va ate `offers: []`
3. Copie um card existente
4. Cole no final da lista antes do fechamento `]`
5. Troque `id`, textos, imagem e botoes
6. Salve
7. Recarregue a pagina

Exemplo:
```js
{
    id: 27,
    pilar: 'Audio',
    subcategoria: 'Microfones',
    categoria: 'TOP',
    titulo: 'Rode Wireless PRO',
    descricao: 'Sistema premium para criadores com audio limpo e gravacao segura.',
    imagem: 'assets/img/products/rode-wireless-pro.jpg',
    botoes: [
        { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://seu-link.com' }
    ]
}
```

---

## Como remover um card

1. Abra `assets/data/site-content.js`
2. Encontre o card pelo `id` ou `titulo`
3. Apague o bloco inteiro entre `{ ... }`
4. Ajuste a virgula do item anterior, se necessario
5. Salve

---

## Como editar o card final de Outros Negocios do Grupo

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
footer: {
    businessTitle: 'Outros Negocios do Grupo',
    businessLinks: [
        { label: 'FatTech - Tecnologia', url: 'https://fattech.com.br' },
        { label: 'Portal Januaria-MG', url: 'https://januaria.mg.gov.br' }
    ]
}
```

Campos:
- `businessTitle`: titulo do card especial final
- `businessLinks`: lista de links exibidos como blocos clicaveis

Dica:
- use nomes curtos e claros
- 2 a 4 links funcionam melhor visualmente

---

## Como editar redes sociais do rodape

Arquivo:
- `assets/data/site-content.js`

Bloco:
```js
socialLinks: [
    { platform: 'Instagram', url: 'https://instagram.com/...' },
    { platform: 'TikTok', url: 'https://tiktok.com/@...' }
]
```

Plataformas que hoje tem icone pronto no sistema:
- `Instagram`
- `WhatsApp`
- `TikTok`

---

## Checklist de personalizacao final

Antes de publicar para publico real:

- trocar `profileImage`
- trocar placeholders dos produtos
- revisar todos os `url` dos botoes
- revisar textos do topo
- revisar titulo e descricao SEO
- testar busca com palavras reais
- testar layout no celular
- testar links de `Outros Negocios do Grupo`

---

## Auditoria tecnica resumida

Estado atual do sistema:
- HTML consistente com a estrutura final do site
- CSS com layout mobile-first, busca e card institucional separados
- JavaScript renderizando tudo a partir de `site-content.js`
- busca interna funcionando com base no conteudo dos cards
- fallback de imagens implementado
- selos e botoes de loja validados

Pontos atuais que ainda sao editoriais, nao tecnicos:
- foto de perfil ainda placeholder
- imagens dos produtos ainda placeholder
- parte dos links externos ainda genericos

---

## Arquivos mais importantes para uso diario

- `assets/data/site-content.js`
- `assets/img/profile/`
- `assets/img/products/`
- `style.css`
- `docs/MANUAL-DE-PERSONALIZACAO.md`

Este e o guia principal para operar e personalizar o projeto.
