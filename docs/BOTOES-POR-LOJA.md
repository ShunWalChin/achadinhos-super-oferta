# Edicao dos botoes por loja em cada card

Agora cada oferta aceita um campo chamado `botoes` dentro de `assets/data/site-content.js`.

## Estrutura basica

```js
{
    id: 1,
    pilar: 'Video',
    subcategoria: 'Cameras Mirrorless',
    categoria: 'TOP',
    titulo: 'Nikon Z8',
    descricao: 'Resolucao 8K RAW e foco por IA.',
    imagem: 'assets/img/products/product-01-placeholder.svg',
    botoes: [
        { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://meli.la/xxxx' },
        { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://amazon.com.br/xxxx' },
        { tipo: 'shopee', label: 'Ver na Shopee', url: 'https://shopee.com.br/xxxx' },
        { tipo: 'outro', label: 'Ver em outra loja', url: 'https://seusite.com/xxxx' }
    ]
}
```

## Tipos de botao disponiveis

- `mercadolivre`: amarelo
- `amazon`: azul
- `shopee`: laranja
- `outro`: lilas

## Regras praticas

- Cada card deve ter pelo menos 1 botao dentro de `botoes`
- Um card pode ter 1, 2, 3 ou 4 botoes
- A ordem em `botoes` sera a ordem visual no card
- O texto do botao pode ser personalizado no campo `label`

## Exemplos prontos

### Card com 1 loja

```js
botoes: [
    { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://meli.la/xxxx' }
]
```

### Card com 2 lojas

```js
botoes: [
    { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://meli.la/xxxx' },
    { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://amazon.com.br/xxxx' }
]
```

### Card com 4 lojas

```js
botoes: [
    { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://meli.la/xxxx' },
    { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://amazon.com.br/xxxx' },
    { tipo: 'shopee', label: 'Ver na Shopee', url: 'https://shopee.com.br/xxxx' },
    { tipo: 'outro', label: 'Ver em outra loja', url: 'https://seusite.com/xxxx' }
]
```

## Melhor forma de organizar

Sugestao de fluxo diario:

1. Escolha o produto
2. Defina em quais lojas ele existe
3. Cole os links no campo `botoes`
4. Ajuste a ordem dos botoes conforme prioridade comercial

## Prioridade sugerida

Quando houver varias lojas, uma ordem boa costuma ser:

1. `mercadolivre`
2. `amazon`
3. `shopee`
4. `outro`

Mas voce pode mudar card por card conforme sua estrategia.
