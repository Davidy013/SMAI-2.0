/* ============================================================
   PÁGINAS · INÍCIO
   ============================================================ */

// Monta o HTML da página inicial (hero, categorias, destaques, editorial, WKF e CTA).
function homePage() {
  const chosen = PRODUCTS.filter(p => p.featured).slice(0, 4);

  // Hero: chamada principal e botões de exploração.
  const hero = `
<section class="hero"><div class="hero-grid"></div><div class="hero-index">01</div><div class="shell"><div class="hero-content"><div class="hero-kicker">${t('heroKicker')}</div><h1 class="display">${t('heroA')}<span>${t('heroB')}</span></h1><p class="hero-copy">${t('heroCopy')}</p><div class="hero-actions"><a class="btn" href="#catalog">${t('explore')} ${svgArrow()}</a><a class="btn outline" href="#about">${t('discover')}</a></div></div></div><div class="hero-corner"><div><strong>EST.<br>1985</strong><small>AUSTRALIA</small></div></div><div class="hero-scroll"><i></i> SCROLL TO EXPLORE</div><div class="hero-note">MASTER YOUR SPORT · SMAI</div></section>`;

  // Faixa de números institucionais.
  const proofbar = `
<div class="proofbar"><div class="shell proof-inner"><div class="proof-item"><strong class="proof-num">1985</strong><span class="proof-label">${t('stat1')} · AUSTRALIA</span></div><div class="proof-item"><strong class="proof-num">40+</strong><span class="proof-label">${t('stat3')}</span></div><div class="proof-item"><strong class="proof-num">GLOBAL</strong><span class="proof-label">${t('stat2')}</span></div><div class="proof-item"><strong class="proof-num">ATHLETE</strong><span class="proof-label">${t('stat4')}</span></div></div></div>`;

  // Grade de modalidades/categorias.
  const categories = `
<section class="section categories"><div class="shell"><div class="section-head reveal"><div><div class="eyebrow">${t('categories')}</div><h2 class="section-title">${t('categoryTitle')}</h2></div><p class="section-intro">${t('categoryIntro')}</p></div><div class="category-grid"><a class="category-card reveal" href="#catalog?cat=gi"><span class="category-number">01 / 05</span><div class="category-meta"><div><h3>${t('catGi')}</h3><p>GI · KUMITE · KATA</p></div><span class="round-arrow">↗</span></div></a><a class="category-card reveal delay-1" href="#catalog?cat=protection"><span class="category-number">02 / 05</span><div class="category-meta"><div><h3>${t('catProt')}</h3><p>PROTECTION GEAR</p></div><span class="round-arrow">↗</span></div></a><a class="category-card reveal delay-2" href="#catalog?cat=gi"><span class="category-number">03 / 05</span><div class="category-meta"><div><h3>${t('catKata')}</h3><p>TRAIN · PERFORM</p></div><span class="round-arrow">↗</span></div></a><a class="category-card reveal delay-1" href="#catalog?cat=belts"><span class="category-number">04 / 05</span><div class="category-meta"><div><h3>${t('catBelts')}</h3><p>DETAILS THAT MATTER</p></div><span class="round-arrow">↗</span></div></a><a class="category-card reveal delay-2" href="#wkf"><span class="category-number">05 / 05</span><div class="category-meta"><div><h3>${t('catWKF')}</h3><p>COMPETITION RANGE</p></div><span class="round-arrow">↗</span></div></a></div></div></section>`;

  // Produtos em destaque com abas por categoria.
  const products = `
<section class="section product-section"><div class="shell"><div class="section-head reveal"><div><div class="eyebrow">${t('productsEyebrow')}</div><h2 class="section-title">${t('featuredTitle')}</h2></div><p class="section-intro">${t('featuredIntro')}</p></div><div class="product-toolbar reveal"><div class="product-tabs"><button class="tab active" data-home-tab="all">${t('all')}</button><button class="tab" data-home-tab="gi">${t('uniforms')}</button><button class="tab" data-home-tab="protection">${t('protection')}</button><button class="tab" data-home-tab="belts">${t('belts')}</button></div><a class="product-link" href="#catalog">${t('allProducts')} ↗</a></div><div class="product-grid" id="featuredGrid">${chosen.map(productCard).join('')}</div><p class="product-disclaimer">* ${t('priceDemo')}. ${lang === 'pt' ? 'Produtos, referências e especificações sujeitos à validação da SMAI.' : 'Products, references and specifications subject to SMAI validation.'}</p></div></section>`;

  // Bloco editorial sobre a marca.
  const editorial = `
<section class="section editorial"><div class="shell editorial-grid"><div class="editorial-photo reveal">${imageTag(IMAGES.action, 'Atleta praticando karatê em um dojo')}</div><div class="editorial-copy reveal delay-1"><div class="eyebrow">${t('editorialEyebrow')}</div><h2 class="section-title">${t('editorialTitle')}</h2><p>${t('editorialCopy')}</p><a href="#about" class="btn outline">${t('history')} ${svgArrow()}</a><div class="editorial-stat"><div><strong>+40</strong><span>${t('years')}</span></div><div><strong>1985</strong><span>WOLLONGONG · AUSTRALIA</span></div></div></div></div></section>`;

  // Chamada para a linha WKF.
  const wkf = `
<section class="section wkf-section"><div class="shell wkf-grid"><div class="wkf-copy reveal"><div class="wkf-mark"><span class="wkf-seal">WKF</span><span>${t('wkfEyebrow')}</span></div><h2>${t('wkfTitle')}</h2><p>${t('wkfCopy')}</p><div class="wkf-list"><span>01 / ${t('uniforms')}</span><span>02 / ${t('protection')}</span><span>03 / ${t('belts')}</span><span>04 / KARATE</span></div><a href="#wkf" class="btn dark" style="margin-top:28px">${t('viewWKF')} ${svgArrow()}</a></div><div class="wkf-visual reveal delay-1"><div class="wkf-panel"><small>WORLD KARATE FEDERATION</small><h3>BUILT TO MEET THE STANDARD.</h3><p>${t('wkfOnly')}</p></div></div></div></section>`;

  // Faixa final de chamada para o orçamento.
  const cta = `
<section class="cta-band"><div class="shell cta-inner"><div><h2>${t('ctaTitle')}</h2><p>${t('ctaCopy')}</p></div><a class="btn light" href="#catalog">${t('startQuote')} ${svgArrow()}</a></div></section>`;

  // Junta as seções na ordem em que aparecem na página.
  return hero + proofbar + categories + products + editorial + wkf + cta;
}
