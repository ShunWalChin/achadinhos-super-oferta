# Hospedagem de teste

## Objetivo

Publicar uma versao de homologacao para revisar layout, busca, cards, selos e interacoes em ambiente real.

## Pode hospedar para teste?

Sim. A base esta pronta para hospedagem de teste estatico.

## Plataformas recomendadas

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## Arquivos necessarios

Publique o conteudo da pasta raiz do projeto com:

- `index.html`
- `style.css`
- `script.js`
- `assets/`

## Checklist antes de subir

- `index.html` esta na raiz
- `assets/data/site-content.js` esta junto no deploy
- a pasta `assets/img` foi enviada completa
- a pasta `assets/icons` foi enviada completa

## Checklist depois de subir

- a pagina abre sem erro de carregamento
- os cards aparecem
- a busca encontra produtos, lojas e categorias em tempo real
- o botao `Limpar` restaura a vitrine completa
- os selos aparecem apenas nos cards configurados
- o card institucional final de `Outros Negocios do Grupo` aparece separado da vitrine
- o layout mobile esta integro
- a pagina funciona com e sem GSAP

## Observacao importante

Esta versao esta pronta para teste de interface e fluxo. Antes da publicacao final, substitua links genericos e placeholders visuais por conteudo definitivo.
