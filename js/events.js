/* ============================================================
   EVENTOS
   Todos os listeners da interface ficam centralizados aqui.
   ============================================================ */

// Ações disparadas por cliques em elementos com data-action.
document.addEventListener('click', e => {
  const actionEl = e.target.closest('[data-action]');

  if (actionEl) {
    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    // Botão "+" do card: adiciona direto se não houver opções, senão abre o produto.
    if (action === 'quick-add') {
      const p = product(id);
      if (p.sizes.length === 1 && p.colors.length === 1) {
        addToCart(id, p.sizes[0], p.colors[0], 1);
      } else {
        openProduct(id);
      }
    }

    // Seleção de tamanho.
    if (action === 'choose-size') {
      selection.size = actionEl.dataset.value;
      document.querySelectorAll('[data-action="choose-size"]').forEach(x => {
        x.classList.toggle('selected', x === actionEl);
      });
      document.getElementById('sizeChosen').textContent = selection.size;
    }

    // Seleção de cor.
    if (action === 'choose-color') {
      selection.color = actionEl.dataset.value;
      document.querySelectorAll('[data-action="choose-color"]').forEach(x => {
        x.classList.toggle('selected', x === actionEl);
      });
      document.getElementById('colorChosen').textContent = selection.color;
    }

    // Controle de quantidade (mínimo 1, máximo 99).
    if (action === 'qty-down' || action === 'qty-up') {
      const input = document.getElementById('detailQty');
      if (input) {
        const delta = action === 'qty-up' ? 1 : -1;
        input.value = Math.max(1, Math.min(99, (parseInt(input.value) || 1) + delta));
      }
    }

    // Botão de adicionar ao orçamento na página do produto.
    if (action === 'detail-add') {
      const p = currentProduct;
      if (!selection.size) { toast(t('sizeRequired')); return; }
      if (!selection.color) { toast(t('colorRequired')); return; }
      const qty = Math.max(1, Math.min(99, parseInt(document.getElementById('detailQty').value) || 1));
      addToCart(p.id, selection.size, selection.color, qty);
    }

    // Remove um item do orçamento.
    if (action === 'remove') {
      cart.splice(+actionEl.dataset.index, 1);
      saveCart();
      route();
    }

    // Limpa todos os filtros do catálogo.
    if (action === 'clear-filters') {
      catalogState = { cat: 'all', wkf: false, discipline: [], query: '', sort: 'featured' };
      refreshCatalog();
    }

    // Troca a imagem principal pela miniatura clicada.
    if (action === 'thumb') {
      const index = +actionEl.dataset.index;
      const src = currentProduct.images[index];
      document.getElementById('detailMain').innerHTML = imageTag(src, currentProduct.name);
      document.querySelectorAll('.thumb').forEach((x, i) => {
        x.classList.toggle('active', i === index);
      });
    }
  }

  // Abas de destaque na página inicial.
  const homeTab = e.target.closest('[data-home-tab]');
  if (homeTab) updateHomeTabs(homeTab.dataset.homeTab);
});

// Botão de idioma: alterna PT/EN, salva a escolha e redesenha a página.
document.getElementById('langBtn').addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  localStorage.setItem('smai_lang', lang);
  route();
});

// Painel de busca.
document.getElementById('searchBtn').addEventListener('click', openSearch);
document.getElementById('closeSearch').addEventListener('click', closeSearch);

// Clique no fundo escuro fecha busca, menu mobile e filtros.
document.getElementById('overlay').addEventListener('click', () => {
  closeSearch();
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('filters')?.classList.remove('mobile-open');
});

// Enviar a busca: atualiza o catálogo ou navega até ele.
document.getElementById('searchGo').addEventListener('click', () => {
  catalogState.query = document.getElementById('globalSearch').value.trim();
  closeSearch();
  if (location.hash === '#catalog') refreshCatalog();
  else location.hash = '#catalog';
});

// Enter no campo de busca tem o mesmo efeito do botão.
document.getElementById('globalSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('searchGo').click();
});

// Botão de orçamento no cabeçalho.
document.getElementById('cartBtn').addEventListener('click', () => {
  location.hash = '#quote';
});

// Menu mobile.
document.getElementById('mobileToggle').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.classList.add('lock');
});

document.getElementById('closeMobile').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.classList.remove('lock');
});

// Cabeçalho com sombra depois de rolar um pouco.
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// Navegação por hash e retorno pelo histórico do navegador.
window.addEventListener('hashchange', route);
window.addEventListener('pageshow', () => {
  if (location.hash) route();
});

// Busca do catálogo em tempo real, sem recarregar a página.
document.addEventListener('input', e => {
  if (e.target.id === 'catalogSearch') {
    catalogState.query = e.target.value;
    const list = getFilteredProducts();
    const grid = document.getElementById('catalogGrid');
    if (grid) {
      grid.innerHTML = list.length
        ? list.map(productCard).join('')
        : `<p class="muted">${t('noResults')}</p>`;
      const count = document.querySelector('.result-count strong');
      if (count) count.textContent = list.length;
      initReveal();
    }
  }
});

// Mudanças em ordenação, filtros e opções dos itens do orçamento.
document.addEventListener('change', e => {
  // Ordenação do catálogo.
  if (e.target.id === 'catalogSort') {
    catalogState.sort = e.target.value;
    refreshCatalog();
  }

  // Filtro de categoria (radio).
  if (e.target.dataset.filter === 'cat') {
    catalogState.cat = e.target.value;
    refreshCatalog();
  }

  // Filtro da coleção WKF (checkbox).
  if (e.target.dataset.filter === 'wkf') {
    catalogState.wkf = e.target.checked;
    refreshCatalog();
  }

  // Filtro de modalidade (checkbox com múltipla seleção).
  if (e.target.dataset.filter === 'discipline') {
    const value = e.target.value;
    catalogState.discipline = e.target.checked
      ? [...new Set([...catalogState.discipline, value])]
      : catalogState.discipline.filter(x => x !== value);
    refreshCatalog();
  }

  // Alteração de tamanho, cor ou quantidade direto na página de orçamento.
  if (e.target.dataset.cart) {
    const item = cart[+e.target.dataset.index];
    const key = e.target.dataset.cart;
    if (key === 'qty') item.qty = Math.max(1, Math.min(99, parseInt(e.target.value) || 1));
    else item[key] = e.target.value;
    saveCart();
    route();
  }
});

// Abre os filtros em telas pequenas.
document.addEventListener('click', e => {
  if (e.target.id === 'mobileFilterBtn') {
    const filters = document.getElementById('filters');
    if (filters) {
      filters.classList.toggle('mobile-open');
      document.getElementById('overlay').classList.toggle('open');
    }
  }
});

// Valida o formulário e envia o pedido de orçamento pelo WhatsApp.
document.addEventListener('submit', e => {
  if (e.target.id !== 'quoteForm') return;
  e.preventDefault();

  const data = Object.fromEntries(new FormData(e.target).entries());

  if (!cart.length) { toast(t('emptyTitle')); return; }

  // Nome obrigatório, e-mail em formato válido, telefone com ao menos 8 dígitos e CEP completo.
  const invalidPhone = data.phone.replace(/\D/g, '').length < 8;
  const invalidCep = (data.cep || '').replace(/\D/g, '').length !== 8;
  if (invalidCep) { toast(t('cepInvalid')); return; }
  if (!data.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || invalidPhone) {
    toast(t('formError'));
    return;
  }

  const message = buildQuoteMessage(data);
  const number = (CONFIG.whatsapp || '').replace(/\D/g, '');

  // Com número configurado abre o WhatsApp; sem número, mostra a prévia para copiar.
  if (number.length >= 12) {
    const url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    showMessagePreview(message);
  }
});
