/* ============================================================
   APP · ROTEADOR
   Decide qual página montar a partir do endereço (#home, #catalog...).
   ============================================================ */

// Lê a rota no hash da URL, monta a página correspondente e atualiza o layout.
function route() {
  const app = document.getElementById('app');
  if (!app) return;

  try {
    // Fecha painéis que possam ter ficado abertos na página anterior.
    document.getElementById('overlay')?.classList.remove('open');
    document.getElementById('searchPanel')?.classList.remove('open');
    document.body.classList.remove('lock');

    // Exemplo de endereço: #catalog?cat=gi
    const raw = decodeURIComponent(location.hash.slice(1) || 'home');
    const [path, query = ''] = raw.split('?');
    const params = new URLSearchParams(query);
    const previousRoute = lastRoute;

    // Ao abrir o catálogo por um link com categoria, respeita a categoria pedida.
    if (path === 'catalog' && params.has('cat')) {
      catalogState.cat = params.get('cat');
    } else if (path === 'catalog' && previousRoute !== 'catalog' && !catalogState.query) {
      // Entrada "limpa" no catálogo: zera os filtros anteriores.
      catalogState.cat = 'all';
      catalogState.wkf = false;
      catalogState.discipline = [];
    }

    lastRoute = path;

    // Escolhe a página de acordo com o caminho.
    let html;
    if (path === 'home') html = homePage();
    else if (path === 'catalog') html = catalogPage();
    else if (path === 'quote') html = quotePage();
    else if (path === 'about') html = aboutPage();
    else if (path === 'wkf') html = wkfPage();
    else if (path === 'faq') html = faqPage();
    else if (path === 'contact') html = contactPage();
    else if (path.startsWith('product/')) html = productPage(path.split('/')[1]);
    else html = homePage(); // Rota desconhecida: volta para a home.

    app.innerHTML = html;
    document.title = 'SMAI — ' + (path === 'home' ? 'Master Your Sport' : t(path === 'quote' ? 'quote' : path));

    updateChrome();
    initReveal();
    if (path === 'quote') initQuoteForm();

    // Ao trocar de página, volta ao topo (menos quando só muda o filtro do catálogo).
    if (path !== 'catalog' || previousRoute !== 'catalog') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Garante que menu mobile e filtros estejam fechados após a troca.
    document.getElementById('mobileMenu')?.classList.remove('open');
    document.body.classList.remove('lock');
    document.getElementById('filters')?.classList.remove('mobile-open');
  } catch (error) {
    // Falha inesperada: mostra uma mensagem amigável em vez de uma tela em branco.
    console.error('Erro ao abrir a rota ' + location.hash, error);
    app.innerHTML = '<section class="shell content-page"><div class="content-narrow"><h1>Não foi possível abrir esta página.</h1><p>Atualize o site e tente novamente. Se o problema continuar, verifique os itens antigos do orçamento.</p><a class="btn" href="#home">Voltar ao início</a></div></section>';
  }
}

// Atualiza contador do orçamento, idioma, textos fixos e menu ativo.
function updateChrome() {
  document.getElementById('cartCount').textContent = countCart();

  // Destaca o idioma ativo no botão PT / EN.
  document.getElementById('langBtn').innerHTML = lang === 'pt' ? '<span>PT</span> / EN' : 'PT / <span>EN</span>';

  // Atualiza os textos marcados com data-t (menu, rodapé, etc).
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.dataset.t;
    if (TEXT[lang][key]) el.textContent = t(key);
  });

  document.getElementById('footerCopy').textContent = t('footerCopy');
  document.getElementById('demoWarning').textContent = t('demoWarning');
  document.getElementById('globalSearch').placeholder = t('searchPlaceholder');

  // Reconstrói o menu mobile no idioma atual.
  document.getElementById('mobileNav').innerHTML = [
    ['home', 'home'],
    ['catalog', 'catalog'],
    ['catalog?cat=gi', 'uniforms'],
    ['catalog?cat=protection', 'protection'],
    ['wkf', 'wkf'],
    ['about', 'about'],
    ['faq', 'faq'],
    ['contact', 'contact']
  ].map(([href, key]) => `<a href="#${href}">${t(key)}</a>`).join('');

  // Marca o item do menu correspondente à rota atual.
  document.querySelectorAll('#desktopNav a').forEach(a => {
    const isActive = a.dataset.nav === lastRoute || (lastRoute === 'product' && a.dataset.nav === 'catalog');
    a.classList.toggle('active', isActive);
  });
}

// Observador único, recriado a cada renderização para não acumular referências.
let revealObserver = null;

// Anima os elementos com a classe .reveal quando entram na tela.
function initReveal() {
  const els = document.querySelectorAll('.reveal');

  // Navegadores sem IntersectionObserver: mostra tudo de uma vez.
  if (!('IntersectionObserver' in window)) {
    els.forEach(x => x.classList.add('visible'));
    return;
  }

  // Descarta os elementos observados na página anterior.
  revealObserver?.disconnect();

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target); // Cada elemento anima apenas uma vez.
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -25px 0px' });

  els.forEach(el => {
    // Elementos que já apareceram não precisam ser observados de novo.
    if (!el.classList.contains('visible')) revealObserver.observe(el);
  });
}
