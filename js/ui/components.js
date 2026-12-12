/* ============================================================
   INTERFACE · COMPONENTES
   Blocos de HTML reutilizados pelas páginas.
   ============================================================ */

// Card de produto reutilizado na home, no catálogo e nas páginas relacionadas.
function productCard(p) { return `<article class="product-card reveal"><div class="product-visual"><a href="#product/${p.id}" class="product-image" aria-label="${escapeHtml(t('details'))}: ${escapeHtml(p.name)}">${imageTag(p.img, p.name)}<div class="product-badges">${p.wkf ? `<span class="badge redbg">${t('wkfLabel')}</span>` : ''}<span class="badge">${t('demo')}</span></div><span class="image-label">${escapeHtml(p.line)} · SMAI</span></a><button class="quick-add" data-action="quick-add" data-id="${p.id}" aria-label="${escapeHtml(t('add'))}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div><div class="product-info"><div class="product-category">${p.cat === 'gi' ? t('uniforms') : p.cat === 'protection' ? t('protection') : t('belts')} / ${p.discipline}</div><h3 class="product-title"><a href="#product/${p.id}">${escapeHtml(p.name)}</a></h3><div class="product-foot"><span class="product-price">${currency(p.price)}</span><a class="product-link" href="#product/${p.id}">${t('details')} ↗</a></div></div></article>` }
