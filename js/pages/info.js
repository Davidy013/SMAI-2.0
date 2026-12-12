/* ============================================================
   PÁGINAS · INSTITUCIONAIS
   Sobre, WKF, dúvidas e contato.
   ============================================================ */

// Página institucional "SMAI".
function aboutPage() { return `<section class="page-hero" data-ghost="1985"><div class="shell"><div class="breadcrumbs"><a href="#home">${t('home')}</a> / ${t('about')}</div><div class="eyebrow" style="margin-top:25px">SMAI · WOLLONGONG, AUSTRALIA</div><h1>${t('aboutTitle')}</h1><p>${t('aboutCopy')}</p></div></section><section class="section"><div class="shell editorial-grid"><div class="editorial-photo reveal">${imageTag(IMAGES.giAlt, 'Uniforme SMAI de karatê')}</div><div class="editorial-copy" style="color:var(--ink)"><div class="eyebrow">EST. 1985</div><h2 class="section-title">${lang === 'pt' ? 'FEITO PARA A PRÓXIMA GERAÇÃO.' : 'MADE FOR THE NEXT GENERATION.'}</h2><p style="color:#626664">${t('editorialCopy')}</p><a href="#catalog" class="btn dark">${t('allProducts')} ${svgArrow()}</a></div></div></section>` }

// Página com os produtos marcados como WKF.
function wkfPage() { let list = PRODUCTS.filter(p => p.wkf); return `<section class="page-hero" data-ghost="WKF"><div class="shell"><div class="breadcrumbs"><a href="#home">${t('home')}</a> / WKF APPROVED</div><div class="eyebrow" style="margin-top:25px">WORLD KARATE FEDERATION</div><h1>WKF APPROVED</h1><p>${t('wkfCopy')}</p></div></section><section class="section product-section"><div class="shell"><div class="notice-panel">${t('wkfOnly')} ${lang === 'pt' ? 'As marcações deste protótipo são demonstrativas.' : 'Labels in this prototype are for demonstration only.'}</div><div class="product-grid">${list.map(productCard).join('')}</div></div></section>` }

// Página de dúvidas frequentes.
function faqPage() { return `<section class="content-page"><div class="shell content-narrow"><div class="eyebrow">SMAI · SUPPORT</div><h1>${t('faqTitle')}</h1>${[1, 2, 3, 4].map(i => `<details class="faq-item"><summary>${t('faq' + i)}</summary><p>${t('faq' + i + 'a')}</p></details>`).join('')}</div></section>` }

// Página de contato.
function contactPage() { return `<section class="content-page"><div class="shell content-narrow"><div class="eyebrow">SMAI · CONTACT</div><h1>${t('contactTitle')}</h1><p>${t('contactCopy')}</p><div class="notice-panel">${t('contactEmail')}: info@smai.com.au<br>${t('contactPhone')}: +61 2 4283 4363<br>${t('contactWebsite')}: smai.com.au</div><a class="btn dark" href="https://www.smai.com.au/" target="_blank" rel="noopener">SMAI WEBSITE ${svgArrow()}</a></div></section>` }
