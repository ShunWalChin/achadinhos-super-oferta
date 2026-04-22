# Sistema de conteudo e manutencao

## Visao geral

Este projeto foi estruturado para manutencao simples e atualizacao diaria.

Arquivos principais:

- `index.html`: casca estrutural da pagina
- `style.css`: visual, responsividade, vidro e microinteracoes
- `script.js`: renderizacao da interface e integracoes de animacao
- `assets/data/site-content.js`: fonte unica do conteudo vivo

## Como o sistema funciona

1. `index.html` carrega a estrutura base do layout
2. `assets/data/site-content.js` injeta o objeto global `window.SITE_CONTENT`
3. `script.js` le esse objeto e monta o hero, cards, botoes e rodape
4. `style.css` aplica a identidade visual e os estados responsivos

## Modelo de dados

O objeto principal e dividido em:

- `site`
- `hero`
- `section`
- `footer`
- `offers`

As ofertas aceitam multiplos botoes por loja usando o campo `botoes`.

## Vantagens operacionais

- atualizacao diaria sem mexer no HTML
- multiplos links por card
- hierarquia visual consistente
- fluxo de manutencao centralizado
- estrutura pronta para evoluir para JSON, planilha ou CMS no futuro

## Validacao minima recomendada

Sempre validar:

- sintaxe de `script.js`
- sintaxe de `assets/data/site-content.js`
- consistencia das imagens locais
- consistencia dos links comerciais

## Estado atual

O codigo JavaScript principal esta sintaticamente valido.
O arquivo de conteudo principal tambem esta sintaticamente valido.
A principal pendencia atual e editorial: substituir links genericos de marketplaces por URLs reais de produto e trocar placeholders visuais por assets finais da marca.
