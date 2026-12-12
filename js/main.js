/* ============================================================
   INICIALIZAÇÃO
   Último arquivo carregado: liga o site à rota atual.
   ============================================================ */

// Ano atual no rodapé.
document.getElementById('year').textContent = new Date().getFullYear();

// Renderiza a página correspondente ao endereço aberto.
route();
