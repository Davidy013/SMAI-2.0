/* ============================================================
   RECURSO · BUSCA E ABAS
   ============================================================ */

// Troca os produtos exibidos nas abas da home.
function updateHomeTabs(cat) {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  // Marca a aba clicada como ativa.
  document.querySelectorAll('[data-home-tab]').forEach(b => {
    b.classList.toggle('active', b.dataset.homeTab === cat);
  });

  // "all" mostra os destaques; as demais abas filtram por categoria.
  const list = cat === 'all'
    ? PRODUCTS.filter(p => p.featured).slice(0, 4)
    : PRODUCTS.filter(p => p.cat === cat).slice(0, 4);

  grid.innerHTML = list.map(productCard).join('');
  initReveal();
}

// Abre o painel de busca e coloca o cursor no campo.
function openSearch() {
  document.getElementById('overlay').classList.add('open');
  document.getElementById('searchPanel').classList.add('open');
  setTimeout(() => document.getElementById('globalSearch').focus(), 250);
}

// Fecha o painel de busca.
function closeSearch() {
  document.getElementById('overlay').classList.remove('open');
  document.getElementById('searchPanel').classList.remove('open');
}
