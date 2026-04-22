/**
 * Renderizador principal com busca interna em tempo real.
 * O conteudo segue centralizado em assets/data/site-content.js.
 *
 * Cada oferta tambem pode receber um selo exclusivo:
 * - diamante
 * - ouro
 * - prata
 * - hot-sale
 */
const IMAGEM_FALLBACK_PADRAO = 'assets/img/products/product-01-placeholder.svg';

const estadoDaPagina = {
    conteudo: null,
    ofertasOriginais: [],
    termoDeBusca: ''
};

function escaparHtml(texto) {
    const mapa = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(texto).replace(/[&<>"']/g, (caractere) => mapa[caractere]);
}

function normalizarSlug(valor) {
    return String(valor || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

function normalizarTexto(valor) {
    return String(valor || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

function usarMovimentoReduzido() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function gsapDisponivel() {
    return typeof window.gsap !== 'undefined' && !usarMovimentoReduzido();
}

function obterConteudo() {
    if (window.SITE_CONTENT) return window.SITE_CONTENT;

    return {
        site: {
            title: 'Achadinhos Super Ofertas | Achados Shopee Amazon ML',
            description: 'Achados e ofertas atualizados para quem acompanha o perfil.',
            themeColor: '#160f33'
        },
        hero: {
            eyebrow: 'achadinhos_super.ofertas',
            status: 'Criador(a) de conteudo digital',
            profileImage: 'assets/img/profile/wal-profile-placeholder.svg',
            profileAlt: 'Perfil Achadinhos Super Ofertas',
            name: 'Achadinhos Super Ofertas',
            subtitle: 'Ofertas imperdiveis | Achados Shopee / Amazon / ML',
            focusLabel: 'Destaque do Perfil',
            focusTitle: 'Compre com descontos exclusivos',
            focusText: 'Ative as notificacoes para nao perder nenhuma oferta e acompanhe os melhores achados do dia.',
            bio: [
                'Ofertas imperdiveis | Achados Shopee / Amazon / ML.',
                'Compre com descontos exclusivos e acompanhe os melhores achados do perfil.'
            ],
            quickActions: [
                { variant: 'primary', label: 'Ver no Instagram', value: '@achadinhos_super.ofertas', url: 'https://www.instagram.com/achadinhos_super.ofertas/' },
                { variant: 'secondary', label: 'Ative as notificacoes', value: 'Nao perca nenhuma oferta', url: 'https://www.instagram.com/achadinhos_super.ofertas/' }
            ],
            stats: [
                { value: '4 posts', label: 'conteudo publicado' },
                { value: '637 seguidores', label: 'comunidade atual' },
                { value: '696 seguindo', label: 'curadoria ativa' }
            ]
        },
        section: {
            kicker: 'Achados atualizados',
            title: 'Vitrine de ofertas do perfil',
            note: 'Explore os cards por loja, tipo de anuncio e categoria para encontrar o que faz sentido para a campanha.',
            chipLabel: 'Sistema vivo',
            chipValue: 'Vitrine dinamica por busca'
        },
        search: {
            kicker: 'Busca inteligente',
            title: 'Encontre um achado em segundos',
            note: 'Pesquise por nome, loja, categoria, subcategoria ou tipo de produto para navegar pela vitrine sem poluicao visual.',
            placeholder: 'Ex.: iPhone, Amazon, microfone, Shopee',
            resultsLabel: 'Resultados visiveis',
            clearLabel: 'Limpar'
        },
        footer: {
            businessTitle: 'Outros Negocios do Grupo',
            businessLinks: [],
            socialTitle: 'Siga os Achadinhos',
            socialLinks: [],
            copyright: '© 2026 Achadinhos Super Ofertas · Grupo Wal de Negocios. Todos os direitos reservados.'
        },
        offers: []
    };
}

function obterClasseBadge(categoria) {
    return categoria === 'TOP' ? 'card-badge badge-top' : 'card-badge badge-cxb';
}

function obterClasseBotao(tipo) {
    const mapa = {
        mercadolivre: 'store-button mercadolivre',
        amazon: 'store-button amazon',
        shopee: 'store-button shopee',
        outro: 'store-button outro'
    };

    return mapa[tipo] || 'store-button outro';
}

function obterRotuloBotaoPadrao(tipo) {
    const mapa = {
        mercadolivre: 'Mercado Livre',
        amazon: 'Amazon',
        shopee: 'Shopee',
        outro: 'Outra loja'
    };

    return mapa[tipo] || 'Abrir link';
}

function obterConfiguracaoDoSelo(selo) {
    const mapa = {
        diamante: { classe: 'selo-card selo-diamante', label: 'Tier 1', titulo: 'Diamante', icone: '◆' },
        ouro: { classe: 'selo-card selo-ouro', label: 'Tier 2', titulo: 'Ouro', icone: '★' },
        prata: { classe: 'selo-card selo-prata', label: 'Tier 3', titulo: 'Prata', icone: '✦' },
        'hot-sale': { classe: 'selo-card selo-hot-sale', label: 'Oferta Viva', titulo: 'Hot Sale', icone: '⚡' }
    };

    return mapa[normalizarSlug(selo)] || null;
}

function obterIconeSocial(plataforma) {
    const icones = {
        Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.013 3.584-.07 4.85c-.054 1.17-.249 1.805-.415 2.227-.217.562-.477.96-.896 1.382-.42.419-.819.679-1.381.896-.422.164-1.057.36-2.227.413-1.266.057-1.646.07-4.85.07s-3.584-.013-4.85-.07c-1.17-.054-1.805-.249-2.227-.415-.562-.217-.96-.477-1.382-.896-.419-.42-.679-.819-.896-1.381-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s.013-3.584.07-4.85c.054-1.17.249-1.805.415-2.227.217-.562.477-.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057-.36 2.227-.413 1.266-.057 1.646-.07 4.85-.07z"/></svg>',
        WhatsApp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.33 24l1.606-5.864C.685 15.79.003 13.148.003 10.418.003 4.673 4.677 0 10.423 0c2.785 0 5.403 1.084 7.37 3.052 1.968 1.968 3.052 4.585 3.052 7.37 0 5.746-4.673 10.42-10.42 10.42-2.6 0-5.143-.664-7.391-1.92L0 24zm6.273-3.638l.32.19c1.196.708 2.455 1.083 3.825 1.083 4.18 0 7.58-3.401 7.58-7.581 0-2.028-.79-3.935-2.222-5.368-1.433-1.432-3.34-2.222-5.367-2.222-4.18 0-7.582 3.401-7.582 7.581 0 1.5.441 2.964 1.275 4.237l.21.32-.977 3.57 3.655-.96zm11.236-4.707c-.161-.082-1.24-.613-1.432-.683-.191-.07-.33-.105-.47.105-.14.21-.541.683-.664.821-.122.14-.245.158-.406.076-.161-.082-.679-.251-1.294-.8-.479-.427-.803-.954-.896-1.118-.093-.164-.01-.253.072-.335.074-.073.161-.19.242-.284.082-.095.109-.161.164-.269.055-.109.027-.206-.013-.288-.04-.082-.33-.797-.453-1.091-.12-.291-.242-.251-.33-.255-.085-.004-.183-.004-.28-.004-.097 0-.255.037-.389.183-.134.146-.512.501-.512 1.221 0 .719.524 1.414.597 1.516.073.102 1.03 1.573 2.496 2.204.349.15.621.24.833.308.35.111.669.096.92.059.28-.041.956-.39 1.091-.767.136-.377.136-.7.096-.767zm.136-11.456c1.787 1.787 2.771 4.162 2.771 6.687 0 5.211-4.239 9.45-9.45 9.45-1.83 0-3.623-.526-5.166-1.521L1.224 22.776l1.3-4.743c-1.096-1.688-1.674-3.656-1.674-5.683C.85 7.139 5.089 2.9 10.3 2.9c2.525 0 4.901.984 6.687 2.771z"/></svg>',
        TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.11-2.89-.68-3.98-1.72-.01 2.22-.01 4.44-.01 6.66 0 2.39-.4 4.9-1.93 6.85-1.81 2.3-4.81 3.39-7.63 2.98-2.6-.39-5.01-2.22-6.14-4.65-.98-2.11-.93-4.68.21-6.73 1.2-2.18 3.57-3.66 6.02-3.67.11 3.92-3.13 5.48-5.12 3.32-.42-.45-.63-.99-.71-1.61.16-.01.32-.02.48-.03a3.52 3.52 0 0 1 2.48 1.01 3.2 3.2 0 0 1 .93 2.27c.01.53-.13 1.08-.41 1.54-.75 1.25-2.29 1.91-3.71 1.66-1.24-.22-2.31-1.12-2.73-2.31-.46-1.3-.18-2.83.74-3.87.97-1.07 2.39-1.67 3.82-1.67h1.03V.02z"/></svg>'
    };

    return icones[plataforma] || '<span>' + escaparHtml(plataforma) + '</span>';
}

function atualizarMetadados(site) {
    document.title = site.title || document.title;
    const descricao = document.querySelector('meta[name="description"]');
    const tema = document.querySelector('meta[name="theme-color"]');

    if (descricao && site.description) descricao.setAttribute('content', site.description);
    if (tema && site.themeColor) tema.setAttribute('content', site.themeColor);
}

function renderizarHero(hero) {
    const imagem = document.getElementById('hero-profile-image');
    document.getElementById('hero-eyebrow').textContent = hero.eyebrow || '';
    document.getElementById('hero-status').textContent = hero.status || '';
    imagem.src = hero.profileImage || IMAGEM_FALLBACK_PADRAO;
    imagem.alt = hero.profileAlt || 'Perfil';
    imagem.loading = 'eager';
    imagem.decoding = 'async';
    document.getElementById('hero-name').textContent = hero.name || '';
    document.getElementById('hero-subtitle').textContent = hero.subtitle || '';
    document.getElementById('hero-focus-label').textContent = hero.focusLabel || '';
    document.getElementById('hero-focus-title').textContent = hero.focusTitle || '';
    document.getElementById('hero-focus-text').textContent = hero.focusText || '';
    document.getElementById('hero-bio').innerHTML = (hero.bio || []).map((linha) => `<p>${escaparHtml(linha)}</p>`).join('');
    document.getElementById('hero-quick-actions').innerHTML = (hero.quickActions || []).map((acao) => `
        <a href="${escaparHtml(acao.url)}" target="_blank" rel="noopener noreferrer" class="quick-action ${escaparHtml(acao.variant || 'primary')}">
            <span>${escaparHtml(acao.label)}</span>
            <strong>${escaparHtml(acao.value)}</strong>
        </a>
    `).join('');
    document.getElementById('hero-stats').innerHTML = (hero.stats || []).map((item) => `
        <div class="trust-item glass-card">
            <strong>${escaparHtml(item.value)}</strong>
            <span>${escaparHtml(item.label)}</span>
        </div>
    `).join('');
}

function renderizarSecao(section) {
    document.getElementById('section-kicker').textContent = section.kicker || '';
    document.getElementById('ofertas-titulo').textContent = section.title || '';
    document.getElementById('section-note').textContent = section.note || '';
    document.getElementById('section-chip-label').textContent = section.chipLabel || '';
    document.getElementById('section-chip-value').textContent = section.chipValue || '';
}

function renderizarCabecalhoDaBusca(search) {
    document.getElementById('search-kicker').textContent = search.kicker || 'Busca inteligente';
    document.getElementById('search-title').textContent = search.title || 'Encontre um achado em segundos';
    document.getElementById('search-note').textContent = search.note || 'Pesquise para navegar pela vitrine.';
    document.getElementById('search-input').placeholder = search.placeholder || 'Busque por produto, loja ou categoria';
    document.getElementById('search-results-label').textContent = search.resultsLabel || 'Resultados visiveis';
    document.getElementById('search-clear').textContent = search.clearLabel || 'Limpar';
}

function enriquecerOferta(oferta) {
    const termos = [
        oferta.pilar,
        oferta.subcategoria,
        oferta.categoria,
        oferta.titulo,
        oferta.descricao,
        ...(Array.isArray(oferta.botoes) ? oferta.botoes.map((botao) => `${botao.tipo} ${botao.label || ''}`) : [])
    ].join(' ');

    return {
        ...oferta,
        _selo: oferta.selo ? normalizarSlug(oferta.selo) : '',
        _busca: normalizarTexto(termos)
    };
}

function buscarOfertas() {
    const termo = normalizarTexto(estadoDaPagina.termoDeBusca);
    if (!termo) return estadoDaPagina.ofertasOriginais;

    return estadoDaPagina.ofertasOriginais.filter((oferta) => oferta._busca.includes(termo));
}

function renderizarBotoesDaOferta(oferta) {
    const botoes = Array.isArray(oferta.botoes) ? oferta.botoes : [];

    if (!botoes.length) {
        return '<a href="#" class="store-button outro disabled" aria-disabled="true"><span>Sem link</span></a>';
    }

    return botoes.map((botao) => {
        const url = botao.url && String(botao.url).trim() ? botao.url : '#';
        const desabilitado = url === '#';
        return `
            <a href="${escaparHtml(url)}" ${desabilitado ? 'aria-disabled="true"' : 'target="_blank" rel="noopener noreferrer"'} class="${obterClasseBotao(botao.tipo)} ${desabilitado ? 'disabled' : ''}">
                <span>${escaparHtml(botao.label || obterRotuloBotaoPadrao(botao.tipo))}</span>
            </a>
        `;
    }).join('');
}

function renderizarSeloDaOferta(oferta) {
    const config = obterConfiguracaoDoSelo(oferta._selo);
    if (!config) return '';

    return `
        <div class="${config.classe}" aria-label="Selo especial ${escaparHtml(config.titulo)}">
            <span class="selo-aura" aria-hidden="true"></span>
            <span class="selo-icone" aria-hidden="true">${escaparHtml(config.icone)}</span>
            <span class="selo-texto">
                <strong>${escaparHtml(config.titulo)}</strong>
                <small>${escaparHtml(config.label)}</small>
            </span>
        </div>
    `;
}

function criarCard(oferta, indice) {
    const ordem = String(indice + 1).padStart(2, '0');

    return `
        <article class="card js-tilt-card ${oferta._selo ? 'has-selo' : ''}" aria-label="Oferta: ${escaparHtml(oferta.titulo)}">
            ${renderizarSeloDaOferta(oferta)}
            <div class="card-media">
                <img src="${escaparHtml(oferta.imagem || IMAGEM_FALLBACK_PADRAO)}" alt="${escaparHtml(oferta.titulo)}" class="card-img" loading="lazy" decoding="async">
                <span class="card-glow" aria-hidden="true"></span>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <div>
                        <div class="card-meta">
                            <span class="card-rank">${escaparHtml(oferta.pilar)}</span>
                            <span class="${obterClasseBadge(oferta.categoria)}">${escaparHtml(oferta.categoria)}</span>
                            <span class="card-subcategory">${escaparHtml(oferta.subcategoria)}</span>
                        </div>
                        <h2 class="card-title">${escaparHtml(oferta.titulo)}</h2>
                    </div>
                    <span class="card-index">#${ordem}</span>
                </div>
                <p class="card-desc">${escaparHtml(oferta.descricao)}</p>
                <div class="card-footer">
                    <div class="store-buttons">${renderizarBotoesDaOferta(oferta)}</div>
                </div>
            </div>
        </article>
    `;
}

function atualizarResumoVisualDeResultados(ofertasVisiveis) {
    const total = estadoDaPagina.ofertasOriginais.length;
    document.getElementById('search-results-count').textContent = String(ofertasVisiveis.length);
    document.getElementById('section-chip-value').textContent = `${ofertasVisiveis.length} de ${total} cards`;

    const clearButton = document.getElementById('search-clear');
    const buscaAtiva = Boolean(normalizarTexto(estadoDaPagina.termoDeBusca));
    clearButton.disabled = !buscaAtiva;
    clearButton.setAttribute('aria-disabled', String(!buscaAtiva));
}

function renderizarOfertas(ofertas, emModoBusca) {
    const container = document.getElementById('links-container');

    if (gsapDisponivel()) {
        document.querySelectorAll('.selo-aura').forEach((el) => window.gsap.killTweensOf(el));
    }

    if (!Array.isArray(ofertas) || !ofertas.length) {
        container.innerHTML = `
            <div class="empty-state glass-card">
                <strong>Nenhum card encontrado para essa busca.</strong>
                <p>${emModoBusca ? 'Tente outro termo, como loja, produto, categoria ou subcategoria.' : 'Nenhuma oferta no momento. Volte logo!'}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = ofertas.map(criarCard).join('');
}

function renderizarRodape(footer) {
    document.getElementById('footer-business-title').textContent = footer.businessTitle || '';
    document.getElementById('footer-social-title').textContent = footer.socialTitle || '';
    document.getElementById('footer-copyright').textContent = footer.copyright || '';
    document.getElementById('footer-business-links').innerHTML = (footer.businessLinks || []).map((item) => `<a href="${escaparHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escaparHtml(item.label)}</a>`).join('');
    document.getElementById('footer-social-links').innerHTML = (footer.socialLinks || []).map((item) => `<a href="${escaparHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escaparHtml(item.platform)}">${obterIconeSocial(item.platform)}</a>`).join('');
}

function ativarFallbackDeImagens() {
    document.querySelectorAll('img').forEach((imagem) => {
        imagem.addEventListener('error', () => {
            if (imagem.dataset.fallbackApplied === 'true') return;
            imagem.dataset.fallbackApplied = 'true';
            imagem.src = IMAGEM_FALLBACK_PADRAO;
        }, { once: true });
    });
}

function iniciarParallaxDeFundo() {
    const orbs = document.querySelectorAll('.orb');
    if (!orbs.length || usarMovimentoReduzido()) return;

    let rafId = 0;
    window.addEventListener('pointermove', (evento) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
            const eixoX = (evento.clientX / window.innerWidth - 0.5) * 18;
            const eixoY = (evento.clientY / window.innerHeight - 0.5) * 18;
            orbs.forEach((orb, indice) => {
                const intensidade = (indice + 1) * 0.35;
                orb.style.transform = `translate3d(${eixoX * intensidade}px, ${eixoY * intensidade}px, 0)`;
            });
        });
    }, { passive: true });
}

function iniciarTiltNosCards() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.js-tilt-card').forEach((card) => {
        const limite = 7;

        card.addEventListener('pointermove', (evento) => {
            const rect = card.getBoundingClientRect();
            const x = (evento.clientX - rect.left) / rect.width;
            const y = (evento.clientY - rect.top) / rect.height;
            card.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * limite * 2}deg) rotateY(${(x - 0.5) * limite * 2}deg) translateY(-4px)`;
        });

        card.addEventListener('pointerleave', () => {
            card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        });
    });
}

function animarCardsFiltrados() {
    if (!gsapDisponivel()) return;
    const cards = document.querySelectorAll('.card');
    if (!cards.length) return;

    window.gsap.fromTo(cards, { opacity: 0, y: 18, scale: 0.985 }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.38,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform'
    });
}

function iniciarAnimacoesDosSelos() {
    const selos = document.querySelectorAll('.selo-card');
    if (!selos.length) return;

    if (gsapDisponivel()) {
        selos.forEach((selo, indice) => {
            const aura = selo.querySelector('.selo-aura');
            window.gsap.fromTo(selo, { scale: 0.92, rotate: -6, opacity: 0 }, {
                scale: 1,
                rotate: 0,
                opacity: 1,
                duration: 0.45,
                delay: indice * 0.04,
                ease: 'back.out(1.8)'
            });

            if (aura) {
                window.gsap.to(aura, {
                    scale: 1.14,
                    opacity: 0.75,
                    duration: 1.4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
            }
        });
    }

    selos.forEach((selo) => {
        selo.addEventListener('pointerenter', () => selo.classList.add('is-awake'));
        selo.addEventListener('pointerleave', () => selo.classList.remove('is-awake'));
    });
}

function aplicarBuscaEAtualizarInterface(animar) {
    const ofertasVisiveis = buscarOfertas();
    const buscaAtiva = Boolean(normalizarTexto(estadoDaPagina.termoDeBusca));
    renderizarOfertas(ofertasVisiveis, buscaAtiva);
    atualizarResumoVisualDeResultados(ofertasVisiveis);
    ativarFallbackDeImagens();
    iniciarTiltNosCards();
    iniciarAnimacoesDosSelos();
    if (animar) animarCardsFiltrados();
}

function vincularEventosDaBusca() {
    const input = document.getElementById('search-input');
    const clear = document.getElementById('search-clear');

    input.addEventListener('input', (evento) => {
        estadoDaPagina.termoDeBusca = evento.target.value || '';
        aplicarBuscaEAtualizarInterface(true);
    });

    clear.addEventListener('click', () => {
        estadoDaPagina.termoDeBusca = '';
        input.value = '';
        aplicarBuscaEAtualizarInterface(true);
        input.focus();
    });
}

function iniciarAnimacoesGsap() {
    if (!gsapDisponivel()) return;

    const cards = document.querySelectorAll('.card');
    window.gsap.set(['.hero-panel', '.section-heading', '.search-panel', '.main-footer'], { opacity: 0, y: 24 });
    window.gsap.set(cards, { opacity: 0, y: 28, scale: 0.985 });
    window.gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to('.hero-panel', { opacity: 1, y: 0, duration: 0.8 })
        .to('.section-heading', { opacity: 1, y: 0, duration: 0.55 }, '-=0.45')
        .to('.search-panel', { opacity: 1, y: 0, duration: 0.55 }, '-=0.35')
        .to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.045 }, '-=0.2')
        .to('.main-footer', { opacity: 1, y: 0, duration: 0.65 }, '-=0.3');

    window.gsap.to('.orb-a', { x: 26, y: 18, duration: 7.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    window.gsap.to('.orb-b', { x: -20, y: 14, duration: 8.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    window.gsap.to('.orb-c', { x: 16, y: -18, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

function iniciarPagina() {
    const conteudo = obterConteudo();
    estadoDaPagina.conteudo = conteudo;
    estadoDaPagina.ofertasOriginais = (conteudo.offers || []).map(enriquecerOferta);
    atualizarMetadados(conteudo.site || {});
    renderizarHero(conteudo.hero || {});
    renderizarSecao(conteudo.section || {});
    renderizarCabecalhoDaBusca(conteudo.search || {});
    renderizarRodape(conteudo.footer || {});
    aplicarBuscaEAtualizarInterface(false);
    vincularEventosDaBusca();
    iniciarParallaxDeFundo();
    iniciarAnimacoesGsap();
}

window.addEventListener('DOMContentLoaded', iniciarPagina);
