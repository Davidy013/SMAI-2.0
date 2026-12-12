/* ============================================================
   NÚCLEO · ESTADO
   Estado compartilhado e persistência do orçamento no navegador.
   ============================================================ */

// Idioma ativo ('pt' ou 'en'), lembrado entre visitas.
let lang = localStorage.getItem('smai_lang') || 'pt';

// Itens do orçamento, recuperados do navegador ao abrir o site.
let cart = loadCart();

// Produto aberto na página de detalhe.
let currentProduct = null;

// Opções escolhidas na página de detalhe (tamanho, cor e quantidade).
let selection = { size: '', color: '', qty: 1 };

// Filtros e ordenação aplicados ao catálogo.
let catalogState = { cat: 'all', wkf: false, discipline: [], query: '', sort: 'featured' };

// Última rota aberta, usada para evitar redesenhos desnecessários.
let lastRoute = 'home';

// Recupera o orçamento salvo no navegador, descartando itens inválidos e normalizando quantidades.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('smai_quote_v2') || '[]');
    if (!Array.isArray(saved)) return [];

    // Mantém apenas itens que ainda existem no catálogo atual.
    const valid = saved.filter(item => item && typeof item === 'object' && product(item.id));

    // Garante quantidade entre 1 e 99 e texto válido em tamanho e cor.
    return valid.map(item => ({
      ...item,
      qty: Math.max(1, Math.min(99, Number.parseInt(item.qty, 10) || 1)),
      size: item.size || '',
      color: item.color || ''
    }));
  } catch {
    // Se o conteúdo salvo estiver corrompido, começa com o orçamento vazio.
    return [];
  }
}

// Salva o orçamento atual no localStorage.
function saveCart() {
  try {
    localStorage.setItem('smai_quote_v2', JSON.stringify(cart));
  } catch {
    // Armazenamento indisponível (modo privado, por exemplo): segue sem salvar.
  }
}
