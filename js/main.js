(function () {
  var d = document, root = d.documentElement;
  function $(s) { return d.querySelector(s); }
  function still() { return root.dataset.motion === 'off'; }

  /* ---------- theme ---------- */
  var tb = $('#theme'), meta = $('meta[name=theme-color]');
  function syncTheme() {
    var dark = root.dataset.theme === 'dark';
    if (tb) tb.setAttribute('aria-pressed', dark);
    if (meta) meta.content = dark ? '#141017' : '#FBF7F2';
  }
  syncTheme();
  if (tb) {
    tb.addEventListener('click', function () {
      var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = t;
      try { localStorage.setItem('theme', t); } catch (e) {}
      syncTheme();
    });
  }

  /* ---------- mobile menu ---------- */
  var burger = $('#burger'), menu = $('#menu');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeMenu();
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- scroll progress + back to top ---------- */
  var bar = $('#bar'), top = $('#top-btn'), ticking = false;
  function onScroll() {
    var h = root.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    if (top) top.hidden = scrollY < 700;
    ticking = false;
  }
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  if (top) {
    top.addEventListener('click', function () {
      scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- effects toggle (saved choice) ---------- */
  var mb = $('#motion');
  function motionLabel() {
    if (!mb) return;
    var off = still();
    mb.textContent = off ? '✦ Effects: Off' : '✦ Effects: On';
    mb.setAttribute('aria-pressed', !off);
  }
  motionLabel();
  if (mb) {
    mb.addEventListener('click', function () {
      var off = !still();
      if (off) root.dataset.motion = 'off'; else delete root.dataset.motion;
      try { localStorage.setItem('motion', off ? 'off' : 'on'); } catch (e) {}
      motionLabel();
    });
  }

  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- books: a cover opens the reader view ---------- */
  (function () {
    var v = d.getElementById('book-viewer');
    if (!v) return;
    var panel = v.querySelector('.bv-panel'),
        im = v.querySelector('#bv-img'),
        tEl = v.querySelector('.bv-title'),
        aEl = v.querySelector('.bv-author'),
        nEl = v.querySelector('.bv-note'),
        back = null, open = false;

    function put(el, val) {
      if (!el) return;
      el.textContent = val || '';
      el.hidden = !val;
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); shut(); return; }
      if (e.key !== 'Tab') return;
      var f = panel.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function shut() {
      if (!open) return;
      open = false;
      v.hidden = true;
      d.body.classList.remove('no-scroll');
      d.removeEventListener('keydown', onKey);
      if (back && back.focus) back.focus();
    }
    function show(card) {
      var pdf = (card.getAttribute('data-pdf') || '').trim(),
          img = card.querySelector('img');
      if (pdf) { window.open(pdf, '_blank', 'noopener'); return; }
      back = card; open = true;
      if (img) {
        im.src = img.currentSrc || img.src;
        im.alt = 'غلاف ' + (card.getAttribute('data-title') || '');
      }
      put(tEl, card.getAttribute('data-title'));
      put(aEl, card.getAttribute('data-author'));
      put(nEl, card.getAttribute('data-note'));
      v.hidden = false;
      d.body.classList.add('no-scroll');
      panel.scrollTop = 0;
      var c = v.querySelector('.bv-close');
      if (c) c.focus();
      d.addEventListener('keydown', onKey);
    }
    d.querySelectorAll('.book-open').forEach(function (card) {
      card.addEventListener('click', function (e) { e.preventDefault(); show(card); });
    });
    v.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) shut();
    });
    im.addEventListener('error', function () { im.style.visibility = 'hidden'; });
    im.addEventListener('load', function () { im.style.visibility = 'visible'; });
  })();
})();
