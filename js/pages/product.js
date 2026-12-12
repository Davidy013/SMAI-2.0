/* ============================================================
   PÁGINAS · PRODUTO
   Detalhe do produto e seleção de opções.
   ============================================================ */

// Monta a página de detalhe do produto com galeria, opções e produtos relacionados.
function productPage(id) {
  const p = product(id);
  if (!p) return catalogPage();

  // Guarda o produto aberto e reinicia as opções escolhidas.
  currentProduct = p;
  selection = { size: '', color: '', qty: 1 };

  // Até três produtos da mesma categoria para a seção "você também pode gostar".
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3);

  return `<div class="shell detail-wrap"><div class="detail-breadcrumb"><a href="#home">${t('home')}</a> / <a href="#catalog">${t('catalog')}</a> / ${escapeHtml(p.line)}</div><div class="detail-grid"><div class="detail-gallery"><div class="thumbs">${(p.images || [p.img]).map((src, i) => `<button class="thumb ${i === 0 ? 'active' : ''}" data-action="thumb" data-index="${i}">${imageTag(src, p.name + ' ' + (i + 1))}</button>`).join('')}</div><div class="detail-main-image" id="detailMain">${imageTag(p.img, p.name)}</div></div><div class="detail-info"><div class="product-category">${p.line} / ${p.cat === 'gi' ? t('uniforms') : p.cat === 'protection' ? t('protection') : t('belts')}</div>${p.wkf ? `<span class="badge redbg" style="display:inline-block;margin-top:12px">${t('wkfLabel')} · ${t('demo')}</span>` : ''}<h1>${escapeHtml(p.name)}</h1><div class="detail-price">${currency(p.price)} <span class="small muted">· ${t('priceDemo')}</span></div><p class="detail-description">${escapeHtml(p.desc[lang])}</p><p class="small muted">${t('productCode')}: ${p.sku}</p><div class="option-block"><div class="option-title"><span>${t('selectSize')}</span><span id="sizeChosen" class="muted"></span></div><div class="size-options">${p.sizes.map(s => `<button class="size-btn" data-action="choose-size" data-value="${s}">${s}</button>`).join('')}</div></div><div class="option-block"><div class="option-title"><span>${t('selectColor')}</span><span id="colorChosen" class="muted"></span></div><div class="color-options">${p.colors.map(c => `<button class="color-btn" title="${c}" aria-label="${c}" style="background:${colorHex(c)}" data-action="choose-color" data-value="${c}"></button>`).join('')}</div></div><div class="option-block"><div class="option-title">${t('quantity')}</div><div class="qty-row"><div class="qty-control"><button data-action="qty-down">−</button><input id="detailQty" value="1" min="1" max="99" type="number"><button data-action="qty-up">+</button></div></div></div><button class="btn detail-add" data-action="detail-add">${t('addQuote')} ${svgArrow()}</button><p class="detail-note">${t('quoteDisclaimer')}</p></div></div><section style="padding:85px 0 0"><div class="section-head"><div><div class="eyebrow">SMAI SELECTION</div><h2 class="section-title">${t('related')}</h2></div></div><div class="product-grid">${related.map(productCard).join('')}</div></section></div>` }
