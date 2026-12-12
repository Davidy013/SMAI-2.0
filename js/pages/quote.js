/* ============================================================
   PÁGINAS · ORÇAMENTO
   Lista de itens, formulário e mensagem enviada à equipe.
   ============================================================ */

// Unidades federativas do Brasil para o campo de estado do formulário.
const BRAZIL_STATES = [
  { uf: 'AC', name: 'Acre' },
  { uf: 'AL', name: 'Alagoas' },
  { uf: 'AP', name: 'Amapá' },
  { uf: 'AM', name: 'Amazonas' },
  { uf: 'BA', name: 'Bahia' },
  { uf: 'CE', name: 'Ceará' },
  { uf: 'DF', name: 'Distrito Federal' },
  { uf: 'ES', name: 'Espírito Santo' },
  { uf: 'GO', name: 'Goiás' },
  { uf: 'MA', name: 'Maranhão' },
  { uf: 'MT', name: 'Mato Grosso' },
  { uf: 'MS', name: 'Mato Grosso do Sul' },
  { uf: 'MG', name: 'Minas Gerais' },
  { uf: 'PA', name: 'Pará' },
  { uf: 'PB', name: 'Paraíba' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'PE', name: 'Pernambuco' },
  { uf: 'PI', name: 'Piauí' },
  { uf: 'RJ', name: 'Rio de Janeiro' },
  { uf: 'RN', name: 'Rio Grande do Norte' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'RO', name: 'Rondônia' },
  { uf: 'RR', name: 'Roraima' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'SE', name: 'Sergipe' },
  { uf: 'TO', name: 'Tocantins' }
];

// Monta a página de orçamento (lista vazia ou itens + formulário de contato).
function quotePage() { cart = cart.filter(item => item && product(item.id)); saveCart(); if (!cart.length) return `<div class="shell quote-page"><div class="quote-head"><div class="eyebrow">SMAI · ${t('quote')}</div><h1>${t('quoteTitle')}</h1></div><div class="empty-cart"><div class="empty-icon">＋</div><h2>${t('emptyTitle')}</h2><p>${t('emptyCopy')}</p><a class="btn" href="#catalog">${t('continue')} ${svgArrow()}</a></div></div>`; return `<div class="shell quote-page"><div class="quote-head"><div class="eyebrow">SMAI · ${t('quote')}</div><h1>${t('quoteTitle')}</h1><p class="muted">${t('quoteIntro')}</p></div><div class="quote-grid"><div><div class="quote-items">${cart.map((item, index) => { const p = product(item.id); if (!p) return ''; return `<article class="quote-item"><div class="quote-item-image">${imageTag(p.img, p.name)}</div><div><h3>${escapeHtml(p.name)}</h3><div class="quote-item-meta">${p.sku} · ${item.size || '—'} · ${item.color || '—'}</div><div class="quote-item-actions"><select class="field" data-cart="size" data-index="${index}" aria-label="${t('selectSize')}">${p.sizes.map(s => `<option ${s === item.size ? 'selected' : ''}>${s}</option>`).join('')}</select><select class="field" data-cart="color" data-index="${index}" aria-label="${t('selectColor')}">${p.colors.map(s => `<option ${s === item.color ? 'selected' : ''}>${s}</option>`).join('')}</select><input class="field" style="width:65px" type="number" min="1" max="99" value="${item.qty}" data-cart="qty" data-index="${index}" aria-label="${t('quantity')}"><button class="remove-item" data-action="remove" data-index="${index}">${t('remove')}</button></div></div><div class="quote-price">${currency(p.price * item.qty)}</div></article>` }).join('')}</div><p style="margin-top:18px"><a class="product-link" href="#catalog">← ${t('continue')}</a></p></div><aside class="quote-summary"><h2>${t('customer')}</h2><p>${t('quoteIntro')}</p><div class="summary-line"><span>${cart.length} ${t('items')}</span><span>${currency(totalCart())}</span></div><div class="summary-total"><span>${t('estimated')}</span><strong>${currency(totalCart())}</strong></div><form id="quoteForm"><div class="quote-form"><label>${t('name')} *<input name="name" required autocomplete="name"></label><label>${t('email')} *<input name="email" type="email" required autocomplete="email"></label><label>${t('phone')} *<input name="phone" required autocomplete="tel"></label><label>${t('cep')} *<input name="cep" id="quoteCep" inputmode="numeric" maxlength="9" required autocomplete="postal-code" placeholder="00000-000"><small class="field-hint" id="cepStatus" aria-live="polite"></small></label><label>${t('number')} *<input name="number" id="quoteNumber" required autocomplete="off"></label><label class="full">${t('street')} *<input name="street" id="quoteStreet" required autocomplete="address-line1"></label><label>${t('state')} *<select name="state" id="quoteState" required autocomplete="address-level1"><option value="">—</option>${BRAZIL_STATES.map(s => `<option value="${s.uf}">${s.name}</option>`).join('')}</select></label><label>${t('city')}<input name="city" id="quoteCity" autocomplete="address-level2"></label><label class="full">${t('complement')}<input name="complement" autocomplete="address-line2"></label><label>${t('country')}<input name="country" value="${lang === 'pt' ? 'Brasil' : 'Brazil'}" autocomplete="country-name"></label><label>${t('club')}<input name="club"></label><label class="full">${t('notes')}<textarea name="notes"></textarea></label></div><button class="btn" type="submit">${t('sendWhats')} ${svgArrow()}</button></form><p class="quote-legal">${t('quoteDisclaimer')}</p><div id="quotePreview"></div></aside></div></div>` }

// Gera a mensagem de orçamento que será enviada pelo WhatsApp.
function buildQuoteMessage(data) {
  // Um bloco por produto: nome, código, opções, quantidade e subtotal.
  const items = cart.map((item, i) => {
    const p = product(item.id);
    return [
      `${i + 1}. ${p.name}`,
      `${t('productCode')}: ${p.sku}`,
      `${t('selectSize')}: ${item.size}`,
      `${t('selectColor')}: ${item.color}`,
      `${t('quantity')}: ${item.qty}`,
      `${currency(p.price)} × ${item.qty} = ${currency(p.price * item.qty)}`
    ].join('\n');
  }).join('\n\n');

  // Cabeçalho com os dados do cliente, depois produtos e totais.
  return [
    t('quoteSubject'),
    '',
    `${t('name')}: ${data.name}`,
    `${t('email')}: ${data.email}`,
    `${t('phone')}: ${data.phone}`,
    `${t('cep')}: ${data.cep || '—'}`,
    `${t('street')}: ${data.street || '—'}${data.number ? ', ' + data.number : ''}`,
    `${t('complement')}: ${data.complement || '—'}`,
    `${t('city')}: ${data.city || '—'}${data.state ? ' - ' + data.state : ''}`,
    `${t('country')}: ${data.country || '—'}`,
    `${t('club')}: ${data.club || '—'}`,
    '',
    lang === 'pt' ? 'PRODUTOS SELECIONADOS' : 'SELECTED PRODUCTS',
    '',
    items,
    '',
    `${t('items')}: ${countCart()}`,
    `${t('estimated')}: ${currency(totalCart())}`,
    '',
    `${t('notes')}: ${data.notes || '—'}`,
    '',
    t('pleaseConfirm')
  ].join('\n');
}

// Mostra a prévia da mensagem quando não há número de WhatsApp configurado.
function showMessagePreview(message) {
  const preview = document.getElementById('quotePreview');
  preview.innerHTML = `<div style="margin-top:16px;padding:14px;background:#232729;border:1px solid #454a4b"><strong style="font-size:10px;text-transform:uppercase;letter-spacing:.1em">${t('sentPreview')}</strong><pre style="white-space:pre-wrap;word-break:break-word;max-height:220px;overflow:auto;color:#d5d8d6;font-size:10px;line-height:1.6;margin:12px 0">${escapeHtml(message)}</pre><button class="btn light" type="button" id="copyQuote">${t('copy')}</button><p style="font-size:9px;color:#aeb3b1">${t('whatsMissing')}</p></div>`;

  // Botão para copiar a mensagem para a área de transferência.
  document.getElementById('copyQuote').onclick = async () => {
    try {
      await navigator.clipboard.writeText(message);
      toast(t('copied'));
    } catch {
      // Sem permissão para copiar: mostra o início da mensagem como fallback.
      toast(message.slice(0, 80) + '…');
    }
  };
}

// Formulário de orçamento: máscara de CEP e preenchimento do endereço via ViaCEP.
function initQuoteForm() {
  const cepInput = document.getElementById('quoteCep');
  if (!cepInput) return; // A página atual não é o orçamento.

  const status = document.getElementById('cepStatus');
  const street = document.getElementById('quoteStreet');
  const state = document.getElementById('quoteState');
  const city = document.getElementById('quoteCity');
  const number = document.getElementById('quoteNumber');

  // Último CEP consultado, para não repetir a busca e descartar respostas antigas.
  let searchedCep = '';

  // Mostra uma mensagem abaixo do campo de CEP.
  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle('error', isError);
  }

  // Consulta o ViaCEP e preenche rua, estado e cidade.
  async function searchCep(cep) {
    setStatus(t('cepLoading'));

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) throw new Error('Falha na consulta');

      const data = await response.json();

      // O usuário pode ter digitado outro CEP enquanto a resposta chegava.
      if (cep !== searchedCep) return;

      if (data.erro) {
        // Limpa o endereço anterior para não enviar dados de outro CEP.
        street.value = '';
        state.value = '';
        city.value = '';
        setStatus(t('cepNotFound'), true);
        return;
      }

      // Mantém o que já estava preenchido caso o ViaCEP não traga o campo.
      street.value = data.logradouro || street.value;
      state.value = data.uf || state.value;
      city.value = data.localidade || city.value;

      setStatus(t('cepFilled'));
      number.focus();
    } catch {
      if (cep !== searchedCep) return;
      setStatus(t('cepError'), true);
    }
  }

  cepInput.addEventListener('input', () => {
    // Formata como 00000-000 enquanto o usuário digita ou cola.
    const digits = cepInput.value.replace(/\D/g, '').slice(0, 8);
    cepInput.value = digits.length > 5
      ? digits.slice(0, 5) + '-' + digits.slice(5)
      : digits;

    setStatus('');

    // Só consulta quando o CEP estiver completo e for diferente do último buscado.
    if (digits.length < 8) {
      searchedCep = '';
      return;
    }
    if (digits === searchedCep) return;

    searchedCep = digits;
    searchCep(digits);
  });
}
