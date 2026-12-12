/* ============================================================
   NÚCLEO · UTILITÁRIOS
   Funções pequenas e genéricas usadas em várias partes do site.
   ============================================================ */

// Tradução: devolve a chave no idioma ativo, com fallback para português e para a própria chave.
function t(k) {
  return TEXT[lang][k] ?? TEXT.pt[k] ?? k;
}

// Formata um número como preço na moeda do idioma ativo (sem centavos).
function currency(n) {
  return new Intl.NumberFormat(CONFIG.currency[lang].locale, {
    style: 'currency',
    currency: CONFIG.currency[lang].code,
    maximumFractionDigits: 0
  }).format(n);
}

// Busca um produto pelo id.
function product(id) {
  return PRODUCTS.find(p => p.id === id);
}

// Soma das quantidades de todos os itens do orçamento.
function countCart() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

// Valor total estimado do orçamento.
function totalCart() {
  return cart.reduce((s, i) => s + (product(i.id)?.price || 0) * i.qty, 0);
}

// Seta reutilizada nos botões e links.
function svgArrow() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';
}

// Cria uma <img> com lazy loading; se a imagem falhar, aplica o fundo de fallback.
function imageTag(src, alt, cls = '') {
  return `<img class="${cls}" src="${src}" alt="${escapeHtml(alt)}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')">`;
}

// Escapa caracteres especiais para evitar HTML quebrado ou injeção.
function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// Mostra uma mensagem temporária no rodapé da tela.
function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2400);
}

// Converte o nome da cor em um valor hexadecimal para os botões de cor.
function colorHex(c) {
  const name = c.toLowerCase();
  if (name.includes('red')) return '#c7192d';
  if (name.includes('blue')) return '#245b9b';
  if (name.includes('black')) return '#202326';
  return '#e7e5df';
}
