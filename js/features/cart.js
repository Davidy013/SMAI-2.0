/* ============================================================
   RECURSO · ORÇAMENTO
   Ações de adicionar item e abrir produto.
   ============================================================ */

// Adiciona um item ao orçamento (ou incrementa a quantidade se já existir).
function addToCart(id, size, color, qty = 1) {
  const p = product(id);
  if (!p) return;

  // Mesmo produto + mesmo tamanho + mesma cor = apenas soma a quantidade.
  const match = cart.find(x => x.id === id && x.size === size && x.color === color);
  if (match) match.qty += qty;
  else cart.push({ id, size, color, qty });

  saveCart();      // Persiste no navegador.
  updateChrome();  // Atualiza o contador do cabeçalho.
  toast(t('added'));
}

// Navega para a página de detalhe do produto.
function openProduct(id) {
  location.hash = 'product/' + id;
}
