/* ============================================================
   PÁGINAS · CATÁLOGO
   Filtros, ordenação e grade de produtos.
   ============================================================ */

// Aplica categoria, coleção WKF, modalidade, busca e ordenação aos produtos.
function getFilteredProducts() {
  const query = (catalogState.query || '').trim().toLowerCase();

  const list = PRODUCTS.filter(p => {
    // Categoria selecionada (ou "all" para todas).
    if (catalogState.cat !== 'all' && p.cat !== catalogState.cat) return false;

    // Somente itens marcados como WKF quando o filtro está ativo.
    if (catalogState.wkf && !p.wkf) return false;

    // Modalidade: aceita qualquer uma das marcadas.
    if (catalogState.discipline.length && !catalogState.discipline.includes(p.discipline)) return false;

    // Busca livre no nome, linha, código e descrição no idioma atual.
    if (query) {
      const haystack = `${p.name} ${p.line} ${p.sku} ${p.desc?.[lang] || ''}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  // Ordenação escolhida no seletor; o padrão destaca os produtos "featured".
  list.sort((a, b) => {
    if (catalogState.sort === 'low') return a.price - b.price;
    if (catalogState.sort === 'high') return b.price - a.price;
    if (catalogState.sort === 'az') return a.name.localeCompare(b.name);
    return Number(b.featured) - Number(a.featured);
  });

  return list;
}

// Monta o HTML da página de catálogo com filtros, busca e grade de produtos.
function catalogPage() { let filtered = getFilteredProducts(); return `<section class="page-hero" data-ghost="SMAI"><div class="shell"><div class="breadcrumbs"><a href="#home">${t('home')}</a> / ${t('catalog')}</div><div class="eyebrow" style="margin-top:25px">SMAI · KARATE EQUIPMENT</div><h1>${t('catalogTitle')}</h1><p>${t('catalogCopy')}</p></div></section><div class="shell catalog-layout"><aside class="filters" id="filters"><div class="filter-head"><strong>${t('filter')}</strong><button class="filter-reset" data-action="clear-filters">${t('clear')}</button></div><div class="filter-group"><h4>${t('category')}</h4>${[['all', t('all')], ['gi', t('uniforms')], ['protection', t('protection')], ['belts', t('belts')]].map(([v, l]) => `<label class="filter-option"><input type="radio" name="category" value="${v}" ${catalogState.cat === v ? 'checked' : ''} data-filter="cat"> ${l}</label>`).join('')}</div><div class="filter-group"><h4>COLLECTION</h4><label class="filter-option"><input type="checkbox" data-filter="wkf" ${catalogState.wkf ? 'checked' : ''}> ${t('wkfLabel')}</label></div><div class="filter-group"><h4>${t('discipline')}</h4>${['Kumite', 'Kata', 'Training'].map(v => `<label class="filter-option"><input type="checkbox" data-filter="discipline" value="${v}" ${catalogState.discipline.includes(v) ? 'checked' : ''}> ${v}</label>`).join('')}</div></aside><div class="catalog-main"><button class="mobile-filter" id="mobileFilterBtn">☷ &nbsp; ${t('filter')} <span>＋</span></button><div class="catalog-toolbar"><span class="result-count"><strong>${filtered.length}</strong> ${t('showing')}</span><div class="catalog-controls"><input class="field" id="catalogSearch" type="search" value="${escapeHtml(catalogState.query)}" placeholder="${t('searchPlaceholder')}"><select class="field" id="catalogSort" aria-label="${t('sort')}"><option value="featured" ${catalogState.sort === 'featured' ? 'selected' : ''}>${t('sortFeatured')}</option><option value="low" ${catalogState.sort === 'low' ? 'selected' : ''}>${t('sortLow')}</option><option value="high" ${catalogState.sort === 'high' ? 'selected' : ''}>${t('sortHigh')}</option><option value="az" ${catalogState.sort === 'az' ? 'selected' : ''}>${t('sortAZ')}</option></select></div></div><div class="product-grid" id="catalogGrid">${filtered.length ? filtered.map(productCard).join('') : `<p class="muted">${t('noResults')}</p>`}</div></div></div>` }

// Redesenha apenas a grade e sincroniza os controles de filtro, sem recarregar a página.
function refreshCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const list = getFilteredProducts();

  // Grade de produtos (ou aviso quando nada é encontrado).
  grid.innerHTML = list.length
    ? list.map(productCard).join('')
    : `<p class="muted">${t('noResults')}</p>`;

  // Atualiza o contador de resultados.
  const count = document.querySelector('.result-count strong');
  if (count) count.textContent = list.length;

  // Reflete o estado atual nos controles do painel de filtros.
  const filters = document.getElementById('filters');
  if (filters) {
    filters.querySelectorAll('[data-filter="cat"]').forEach(el => {
      el.checked = el.value === catalogState.cat;
    });

    const wkf = filters.querySelector('[data-filter="wkf"]');
    if (wkf) wkf.checked = catalogState.wkf;

    filters.querySelectorAll('[data-filter="discipline"]').forEach(el => {
      el.checked = catalogState.discipline.includes(el.value);
    });
  }

  // Mantém busca e ordenação iguais ao estado atual.
  const search = document.getElementById('catalogSearch');
  if (search && search.value !== catalogState.query) search.value = catalogState.query;

  const sort = document.getElementById('catalogSort');
  if (sort) sort.value = catalogState.sort;

  initReveal();
}
