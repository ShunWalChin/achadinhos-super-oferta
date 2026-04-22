# Operacao diaria do site

## Arquivo principal de edicao

O conteudo vivo do site fica em:

`assets/data/site-content.js`

Esse arquivo controla:

- metadados da pagina (`site`)
- topo e perfil (`hero`)
- titulo da vitrine (`section`)
- sistema de filtros por tags (`filters`)
- links institucionais e redes (`footer`)
- produtos, botoes, tags e selos por card (`offers`)

## Estrutura atual de uma oferta

Cada item dentro de `offers` usa este formato:

```js
{
    id: 1,
    selo: 'diamante',
    pilar: 'Video',
    subcategoria: 'Cameras Mirrorless',
    categoria: 'TOP',
    titulo: 'Nikon Z8',
    descricao: 'Resolucao 8K RAW e foco por IA.',
    imagem: 'assets/img/products/product-01-placeholder.svg',
    tags: {
        origem: ['mercadolivre', 'amazon'],
        formato: ['produto-fisico'],
        nivel: ['profissional'],
        segmento: ['cameras', 'hardware']
    },
    botoes: [
        { tipo: 'mercadolivre', label: 'Ver no Mercado Livre', url: 'https://meli.la/xxxx' },
        { tipo: 'amazon', label: 'Ver na Amazon', url: 'https://amazon.com.br/produto' }
    ]
}
```

## Sistema de selos especiais

Cada card pode ter no maximo 1 selo ativo.

Tipos disponiveis:

- `diamante`
- `ouro`
- `prata`
- `hot-sale`

Se nao quiser selo em um card, basta remover o campo `selo`.

## Hierarquia sugerida dos selos

- `diamante`: tier 1
- `ouro`: tier 2
- `prata`: tier 3
- `hot-sale`: oferta com urgencia comercial

## Regras praticas dos selos

- Use apenas 1 selo por card
- O selo aparece no canto superior direito do card
- O selo e visual e animado automaticamente pelo JavaScript
- O melhor gatilho e simplesmente definir `selo: 'tipo-do-selo'`

## Como funcionam os filtros

- Cada grupo de filtro fica em `filters.groups`
- Cada grupo mostra `ALL` por padrao na tela
- O usuario pode ativar uma ou mais tags por grupo
- A logica da tela usa OR dentro do grupo e AND entre grupos
- Se uma oferta nao tiver `tags`, o sistema tenta inferir tags automaticamente a partir dos botoes e do tipo de produto

## Fluxo diario recomendado

1. Abra `assets/data/site-content.js`
2. Atualize os textos do topo se necessario
3. Revise ou substitua itens dentro de `offers`
4. Defina ou ajuste `tags` dos cards que precisam de classificacao personalizada
5. Ative o `selo` apenas nos cards que merecem destaque especial
6. Atualize as imagens em `assets/img/products` quando houver criativos reais
7. Confira se cada card possui pelo menos 1 botao valido em `botoes`
8. Salve o arquivo e recarregue a pagina no navegador

## Checklist antes de publicar

- Os filtros mostram os grupos corretos
- O estado inicial da tela fica em `ALL`
- Cada card com selo tem apenas 1 selo
- Todos os links abrem a pagina correta do produto
- Nenhum botao aponta para homepage generica por engano
- As imagens dos produtos correspondem ao item do card
- O card principal da campanha esta no topo da lista
