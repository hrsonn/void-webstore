document.addEventListener('DOMContentLoaded', function () {

  /* ============================================
     TOAST NOTIFICATION
     ============================================ */
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('toast--visible');
    clearTimeout(el._hide);
    el._hide = setTimeout(function () {
      el.classList.remove('toast--visible');
    }, 2500);
  }

  /* ============================================
     CART (localStorage)
     ============================================ */
  function getCart() {
    try { return JSON.parse(localStorage.getItem('void_cart')) || []; } catch (e) { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem('void_cart', JSON.stringify(cart));
    updateBadge();
  }

  function updateBadge() {
    var cart = getCart();
    var total = cart.reduce(function (sum, i) { return sum + i.qty; }, 0);
    var badge = document.getElementById('cart-badge');
    if (!badge) {
      var cartLink = document.querySelector('.top-nav__link[href*="cart"]');
      if (!cartLink) return;
      badge = document.createElement('span');
      badge.id = 'cart-badge';
      badge.className = 'cart-badge';
      cartLink.appendChild(badge);
    }
    if (total > 0) {
      badge.textContent = total > 9 ? '9+' : total;
      badge.classList.add('cart-badge--visible');
    } else {
      badge.classList.remove('cart-badge--visible');
    }
  }

  function addToCart(product) {
    var cart = getCart();
    var key = product.name + '|' + (product.size || '');
    var existing = cart.find(function (i) { return (i.name + '|' + (i.size || '')) === key; });
    if (existing) {
      existing.qty += product.qty || 1;
    } else {
      cart.push({ name: product.name, price: product.price, size: product.size || '', qty: product.qty || 1, image: product.image || '' });
    }
    saveCart(cart);
    showToast(product.name + ' adicionado ao carrinho');
  }

  function removeFromCart(key) {
    var cart = getCart().filter(function (i) { return (i.name + '|' + (i.size || '')) !== key; });
    saveCart(cart);
    renderCartPage();
  }

  function updateQty(key, delta) {
    var cart = getCart();
    var item = cart.find(function (i) { return (i.name + '|' + (i.size || '')) === key; });
    if (item) {
      item.qty = Math.max(1, item.qty + delta);
      saveCart(cart);
      renderCartPage();
    }
  }

  function renderCartPage() {
    var container = document.querySelector('.cart-items');
    var summary = document.querySelector('.cart-summary');
    if (!container) return;
    var cart = getCart();
    if (!cart.length) {
      container.innerHTML =
        '<div class="cart-empty"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg><p style="color:var(--text-muted);font-size:14px;margin-top:16px;">Seu carrinho está vazio.</p><a href="home.html#shop" class="pill-btn pill-btn--outline" style="margin-top:16px;padding:10px 28px;">VER PRODUTOS</a></div>';
      if (summary) summary.innerHTML = '';
      return;
    }
    var html = '';
    var subtotal = 0;
    cart.forEach(function (item) {
      var key = item.name + '|' + (item.size || '');
      var lineTotal = item.price * item.qty;
      subtotal += lineTotal;
      html += '<div class="cart-item">' +
        '<div class="cart-item__image"><img src="' + (item.image || 'assets/images/boxy-t-shirt.png') + '" alt="' + item.name + '"></div>' +
        '<div class="cart-item__info">' +
        '<div class="cart-item__name">' + item.name + '</div>' +
        '<div class="cart-item__variant">' + (item.size ? 'Tamanho: ' + item.size : '') + '</div>' +
        '<div class="cart-item__qty">' +
        '<button class="cart-item__qty-btn" data-key="' + key + '" data-delta="-1">-</button>' +
        '<span class="cart-item__qty-value">' + item.qty + '</span>' +
        '<button class="cart-item__qty-btn" data-key="' + key + '" data-delta="1">+</button>' +
        '<button class="cart-item__qty-btn" data-key="' + key + '" data-remove="true" style="margin-left:12px;font-size:11px;opacity:0.4;">&times;</button>' +
        '</div></div>' +
        '<div class="cart-item__price">R$ ' + lineTotal.toFixed(2).replace('.', ',') + '</div>' +
        '</div>';
    });
    container.innerHTML = html;
    if (summary) {
      var total = subtotal;
      summary.innerHTML =
        '<div class="cart-summary__title">RESUMO</div>' +
        '<div class="cart-summary__row"><span>Subtotal</span><span>R$ ' + subtotal.toFixed(2).replace('.', ',') + '</span></div>' +
        '<div class="cart-summary__row"><span>Frete</span><span>Calcular</span></div>' +
        '<input type="text" class="cart-summary__cep" placeholder="Calcular frete (CEP)">' +
        '<div class="cart-summary__row cart-summary__row--total"><span>Total</span><span>R$ ' + total.toFixed(2).replace('.', ',') + '</span></div>' +
        '<a href="checkout.html" class="pill-btn pill-btn--solid cart-summary__checkout">FINALIZAR PEDIDO</a>';
      setupCartCep(summary.querySelector('.cart-summary__cep'));
    }
    // Re-bind qty buttons
    container.querySelectorAll('.cart-item__qty-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = this.getAttribute('data-key');
        if (this.getAttribute('data-remove')) {
          removeFromCart(key);
        } else {
          updateQty(key, parseInt(this.getAttribute('data-delta'), 10));
        }
      });
    });
  }

  // Add to cart buttons
  document.querySelectorAll('.btn-add-to-cart').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = this.closest('.product-detail__panel--right');
      if (!panel) return;
      var name = panel.querySelector('.product-detail__name');
      var price = panel.querySelector('.product-detail__price');
      var size = panel.querySelector('.size-selector');
      var img = document.querySelector('.product-detail__image img');
      addToCart({
        name: name ? name.textContent.trim() : 'Produto',
        price: parseFloat((price ? price.textContent.replace(/[R$\s.]/g, '').replace(',', '.') : '0').replace(/[^0-9.]/g, '')) || 0,
        size: size ? size.value : '',
        image: img ? img.getAttribute('src') : ''
      });
      var original = this.textContent;
      this.textContent = 'ADICIONADO';
      this.style.background = '#2a2a2a';
      this.style.color = '#f0f0f0';
      setTimeout(function () { btn.textContent = original; btn.style.background = ''; btn.style.color = ''; }, 1500);
    });
  });

  updateBadge();
  renderCartPage();

  /* ============================================
     SHOP — SEARCH + FILTERS
     ============================================ */
  function filterProducts() {
    var searchInput = document.querySelector('.shop-filters__search');
    var query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    var checkedCats = [];
    var checkedSizes = [];
    var checkedPrices = [];
    document.querySelectorAll('.shop-filters__group').forEach(function (group) {
      var title = group.querySelector('.shop-filters__title');
      if (!title) return;
      var label = title.textContent.trim().toLowerCase();
      group.querySelectorAll('.shop-filters__checkbox').forEach(function (cb, idx) {
        if (cb.checked) {
          var text = group.querySelectorAll('.shop-filters__item')[idx];
          var val = text ? text.textContent.trim() : '';
          if (label === 'categoria') checkedCats.push(val);
          else if (label === 'tamanho') checkedSizes.push(val);
          else if (label === 'preço') checkedPrices.push(val);
        }
      });
    });
    document.querySelectorAll('.shop-grid .product-card').forEach(function (card) {
      var name = (card.querySelector('.product-card__name') || {}).textContent || '';
      var priceText = (card.querySelector('.product-card__price') || {}).textContent || '';
      var priceNum = parseFloat(priceText.replace(/[R$\s.]/g, '').replace(',', '.')) || 0;
      var cat = card.getAttribute('data-category') || '';
      var size = card.getAttribute('data-size') || '';
      var matchSearch = !query || name.toLowerCase().includes(query);
      var matchCat = !checkedCats.length || checkedCats.some(function (c) { return cat.includes(c.toLowerCase()) || name.toLowerCase().includes(c.replace('camisetas', 't-shirt').replace('moletons', 'hoodie').replace('mangas longas', 'long sleeve').toLowerCase()); });
      var matchSize = !checkedSizes.length || checkedSizes.some(function (s) { return size.includes(s); });
      var matchPrice = true;
      if (checkedPrices.length) {
        matchPrice = false;
        checkedPrices.forEach(function (p) {
          if (p.includes('até') || p.includes('ate')) {
            var max = parseFloat(p.replace(/[^0-9,]/g, '').replace(',', '.')) || 999;
            if (priceNum <= max) matchPrice = true;
          } else if (p.includes('+')) {
            var min = parseFloat(p.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
            if (priceNum >= min) matchPrice = true;
          } else {
            var parts = p.split('-');
            if (parts.length === 2) {
              var lo = parseFloat(parts[0].replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
              var hi = parseFloat(parts[1].replace(/[^0-9,]/g, '').replace(',', '.')) || 999;
              if (priceNum >= lo && priceNum <= hi) matchPrice = true;
            }
          }
        });
      }
      card.classList.toggle('product-card--hidden', !(matchSearch && matchCat && matchSize && matchPrice));
    });
  }

  document.querySelectorAll('.shop-filters__search').forEach(function (input) {
    input.addEventListener('input', filterProducts);
  });
  document.querySelectorAll('.shop-filters__checkbox').forEach(function (cb) {
    cb.addEventListener('change', filterProducts);
  });

  /* ============================================
     FAQ ACCORDION
     ============================================ */
  document.querySelectorAll('.faq-item__question').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = this.closest('.faq-item');
      var isOpen = item.classList.contains('faq-item--open');
      document.querySelectorAll('.faq-item--open').forEach(function (o) { o.classList.remove('faq-item--open'); });
      if (!isOpen) item.classList.add('faq-item--open');
    });
  });

  /* ============================================
     REVIEW CAROUSEL
     ============================================ */
  var reviews = [
    {
      initials: 'GC', name: 'Gustavo Cobello',
      text: '"Essa manga longa é simplesmente incrível. A estampa dos querubins com a frase \'F*CK EVIL\' tem uma vibe dark e artística que eu amei, e o detalhe na manga é um diferencial e tanto. Tecido macio, confortável e com ótimo caimento. Já recebi vários elogios usando ela. Super recomendo."'
    },
    {
      initials: 'LM', name: 'Larissa Mendes',
      text: '"O moletom oversized é perfeito. O tecido é grosso e quente, ideal para o inverno. A estampa é discreta mas marcante. Já pedi o segundo."'
    },
    {
      initials: 'RF', name: 'Rafael Fernandes',
      text: '"Camiseta boxy com caimento impecável. Usei no show e recebi vários elogios. O algodão é de alta qualidade. Virei cliente fiel."'
    }
  ];
  var reviewIdx = 0;
  var reviewCard = document.querySelector('.review-card');
  var reviewArrows = document.querySelectorAll('.review-nav__arrow');
  function renderReview(idx) {
    if (!reviewCard) return;
    var r = reviews[idx % reviews.length];
    reviewCard.querySelector('.review-card__initials').textContent = r.initials;
    reviewCard.querySelector('.review-card__name').textContent = r.name;
    reviewCard.querySelector('.review-card__text').textContent = r.text;
  }
  if (reviewArrows.length && reviewCard) {
    reviewArrows.forEach(function (arrow) {
      arrow.addEventListener('click', function () {
        var dir = this.getAttribute('aria-label') === 'Próximo' ? 1 : -1;
        reviewIdx = (reviewIdx + dir + reviews.length) % reviews.length;
        renderReview(reviewIdx);
      });
    });
  }

  /* ============================================
     ACTIVE NAV LINK
     ============================================ */
  var currentPath = window.location.pathname.split('/').pop() || 'home.html';
  document.querySelectorAll('.top-nav__link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath) link.classList.add('top-nav__link--active');
  });

  /* ============================================
     PRODUCT GALLERY THUMBNAILS
     ============================================ */
  document.querySelectorAll('.product-gallery__thumb').forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      var mainImg = document.querySelector('.product-detail__image img');
      if (!mainImg) return;
      var src = this.querySelector('img');
      if (src) {
        mainImg.src = src.getAttribute('src');
        document.querySelectorAll('.product-gallery__thumb').forEach(function (t) { t.classList.remove('product-gallery__thumb--active'); });
        this.classList.add('product-gallery__thumb--active');
      }
    });
  });

  /* ============================================
     SCROLL SNAP DOTS
     ============================================ */
  var sections = document.querySelectorAll('.page-section');
  var dots = document.querySelectorAll('.bottom-nav__dot');
  if (sections.length && dots.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = Array.from(sections).indexOf(entry.target);
          if (idx >= 0 && idx < dots.length) {
            dots.forEach(function (d) { d.classList.remove('bottom-nav__dot--active'); });
            dots[idx].classList.add('bottom-nav__dot--active');
          }
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ============================================
     VIA CEP
     ============================================ */
  function setupCep(inputId, ruaId, bairroId, cidadeId, estadoId, numeroId) {
    var cepInput = document.getElementById(inputId);
    if (!cepInput) return;
    cepInput.addEventListener('blur', function () {
      var cep = this.value.replace(/\D/g, '');
      if (cep.length !== 8) return;
      var xhr = new XMLHttpRequest();
      xhr.open('GET', 'https://viacep.com.br/ws/' + cep + '/json/');
      xhr.onload = function () {
        if (xhr.status !== 200) return;
        var data = JSON.parse(xhr.responseText);
        if (data.erro) return;
        if (ruaId) { var r = document.getElementById(ruaId); if (r) r.value = data.logradouro || ''; }
        if (bairroId) { var b = document.getElementById(bairroId); if (b) b.value = data.bairro || ''; }
        if (cidadeId) { var c = document.getElementById(cidadeId); if (c) c.value = data.localidade || ''; }
        if (estadoId) { var e = document.getElementById(estadoId); if (e) e.value = data.uf || ''; }
        if (numeroId) { var n = document.getElementById(numeroId); setTimeout(function () { n.focus(); }, 100); }
      };
      xhr.send();
    });
    cepInput.addEventListener('input', function () {
      var raw = this.value.replace(/\D/g, '');
      this.value = raw.length > 5 ? raw.slice(0, 5) + '-' + raw.slice(5, 8) : raw;
    });
  }

  setupCep('cep', 'rua', 'bairro', 'cidade', 'estado', 'numero');
  setupCartCep(document.querySelector('.cart-summary__cep'));

  function setupCartCep(el) {
    if (!el) return;
    el.addEventListener('blur', function () {
      var cep = this.value.replace(/\D/g, '');
      if (cep.length !== 8) return;
      var xhr = new XMLHttpRequest();
      xhr.open('GET', 'https://viacep.com.br/ws/' + cep + '/json/');
      xhr.onload = function () {
        if (xhr.status !== 200) return;
        var data = JSON.parse(xhr.responseText);
        if (data.erro) return;
        var freteRow = document.querySelector('.cart-summary__row:nth-child(3) span:last-child');
        if (freteRow) freteRow.textContent = 'R$ 25,00';
        showToast('Frete calculado: R$ 25,00 para ' + (data.localidade || 'sua região'));
      };
      xhr.send();
    });
    el.addEventListener('input', function () {
      var raw = this.value.replace(/\D/g, '');
      this.value = raw.length > 5 ? raw.slice(0, 5) + '-' + raw.slice(5, 8) : raw;
    });
  }

  /* ============================================
     SIZE SELECTOR
     ============================================ */
  document.querySelectorAll('.size-selector').forEach(function (sel) {
    sel.addEventListener('change', function () { if (this.value) this.style.color = '#f0f0f0'; });
  });

  /* ============================================
     SHARE
     ============================================ */
  document.querySelectorAll('.btn-share').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (navigator.share) { navigator.share({ title: document.title, url: window.location.href }).catch(function () {}); }
      else { showToast('Link copiado!'); }
    });
  });

  /* ============================================
     LOGIN / FORGOT
     ============================================ */
  var forgotBtn = document.querySelector('.login-form__forgot');
  if (forgotBtn) forgotBtn.addEventListener('click', function () { showToast('Função de recuperação em breve.'); });
  var loginForm = document.querySelector('.login-form');
  if (loginForm) loginForm.addEventListener('submit', function (e) { e.preventDefault(); showToast('Login simulado — backend em desenvolvimento.'); });
  var googleBtn = document.querySelector('.login-form__google');
  if (googleBtn) googleBtn.addEventListener('click', function () { showToast('Login com Google — integração futura.'); });

  /* ============================================
     SCROLL REVEAL
     ============================================ */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });
});
