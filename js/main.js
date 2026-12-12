(function () {
  const S = window.SITE || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const page = document.body.dataset.page || '';
  document.documentElement.classList.add('js');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), S);
  /* Values from content.js end up in href/src. Only same-site paths and https links are let through,
     so a typo or a pasted "javascript:" link can never become a clickable script. */
  const safeUrl = (u) => {
    const s = String(u ?? '').trim();
    if (!s) return '';
    try {
      const url = new URL(s, location.href);
      if (url.protocol === 'https:' || (url.origin === location.origin && /^https?:$/.test(url.protocol))) return s;
    } catch (e) { /* not a URL */ }
    return '';
  };
  const httpsUrl = (u) => { const s = safeUrl(u); return /^https:\/\//i.test(s) ? s : ''; };
  const handle = (h) => String(h || '').replace(/[^\w.]/g, '');
  const waNumber = String(S.whatsapp || '').replace(/\D/g, '');
  const waLink = (msg) => `https://wa.me/${waNumber}?text=${encodeURIComponent(msg || S.whatsappMessage || '')}`;
  const tel = `tel:+${waNumber}`;
  const pad2 = (n) => String(n).padStart(2, '0');
  const slugify = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const imgIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>';
  const placeholder = (label) => `<div class="placeholder">${imgIcon}<span>${esc(label)}</span></div>`;
  const typeLabel = { flyer: 'Event flyer', corporate: 'Corporate flyer', motion: 'Motion', logo: 'Logo' };

  const work = (S.work || []).map((w, i) => ({ ...w, image: safeUrl(w.image), video: safeUrl(w.video), gallery: (w.gallery || []).map(safeUrl), slug: w.slug || slugify(w.title) || `project-${i + 1}`, n: i + 1 }));
  const projectUrl = (w) => `project.html?p=${encodeURIComponent(w.slug)}`;
  const media = (w, opts = {}) => {
    if (w.video) return `<video src="${esc(w.video)}" ${w.image ? `poster="${esc(w.image)}"` : ''} autoplay muted loop playsinline preload="metadata"${opts.controls ? ' controls' : ''}></video>`;
    if (w.image) return `<img src="${esc(w.image)}" alt="${esc(w.title)} for ${esc(w.client)}"${opts.eager ? '' : ' loading="lazy"'}>`;
    return placeholder(`Add your ${(typeLabel[w.type] || 'design').toLowerCase()}`);
  };

  /* ---------- intro loader (home page only, once per visit) ---------- */
  let seen = false;
  try { seen = sessionStorage.getItem('da-intro') === '1'; } catch (e) { seen = true; }
  const ready = () => document.body.classList.add('is-ready');
  if (page === 'home' && !reduce && !seen) {
    const MARK = 'M18 1103 L629 18 L842 446 L529 641 L714 450 L499 450 L268 846 L879 540 L1160 1103 L780 1103 L978 1011 L819 707 Z';
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = `
      <div class="loader-door loader-door-l"></div><div class="loader-door loader-door-r"></div>
      <div class="loader-stage">
        <div class="loader-top"><span>Designer Asit</span><span>Flyer &amp; motion design</span></div>
        <div class="loader-mid">
          <svg class="loader-mark" viewBox="-20 -20 1220 1160"><path class="loader-mark-fill" d="${MARK}"/><path class="loader-mark-line" pathLength="1" d="${MARK}"/></svg>
          <div class="loader-word"><span></span></div>
        </div>
        <div class="loader-foot">
          <div class="loader-bar"><i></i></div>
          <div class="loader-meta"><span class="loader-count">000</span><span class="loader-hint">Click to skip</span></div>
        </div>
      </div>`;
    document.body.appendChild(loader);
    const count = $('.loader-count', loader);
    const bar = $('.loader-bar i', loader);
    const wordBox = $('.loader-word', loader);
    const words = ['Flyers', 'Motion', 'Logos'];
    const DURATION = 2100;
    let finished = false, raf = 0, shown = -1;
    const start = performance.now();
    const showWord = (n) => {
      if (n === shown) return;
      shown = n;
      const next = document.createElement('span');
      next.textContent = words[n];
      wordBox.replaceChildren(next);
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      loader.classList.add('is-done');
      setTimeout(ready, 350);
      setTimeout(() => loader.remove(), 1300);
      try { sessionStorage.setItem('da-intro', '1'); } catch (e) { /* storage blocked: fine */ }
    };
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 2.2);
      count.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      bar.style.transform = `scaleX(${eased})`;
      showWord(Math.min(words.length - 1, Math.floor(t * words.length)));
      if (t < 1) raf = requestAnimationFrame(tick); else setTimeout(finish, 260);
    };
    showWord(0);
    raf = requestAnimationFrame(tick);
    setTimeout(finish, DURATION + 1500);   // safety net if the tab was in the background
    loader.addEventListener('click', finish);
  } else {
    requestAnimationFrame(ready);
  }

  /* ---------- shared bits on every page ---------- */
  $$('[data-text]').forEach((el) => { el.textContent = get(el.dataset.text) ?? ''; });
  $$('[data-wa]').forEach((el) => { el.href = waLink(); el.target = '_blank'; el.rel = 'noopener'; });
  $$('.js-tel').forEach((a) => { a.href = tel; });
  $$('.js-ig').forEach((a) => { a.href = `https://www.instagram.com/${handle(S.instagram)}`; if (!a.textContent.trim()) a.textContent = `@${handle(S.instagram)}`; a.target = '_blank'; a.rel = 'noopener'; });
  $$('.js-map').forEach((a) => { a.href = httpsUrl(S.mapLink) || '#'; a.target = '_blank'; a.rel = 'noopener'; });
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  const clock = $('#clock');
  if (clock) {
    const tick = () => {
      try { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: S.timezone || undefined }).format(new Date()); }
      catch (e) { clock.textContent = new Date().toTimeString().slice(0, 5); }
    };
    tick();
    setInterval(tick, 15000);
  }

  /* mobile menu */
  const toggle = $('#nav-toggle');
  const links = $('#nav-links');
  if (toggle && links) {
    const setMenu = (open) => {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
    $$('a', links).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  }

  const nav = $('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* rotating words (hero and about greeting) */
  const rotate = (el, words, every) => {
    if (!el || reduce || words.length < 2) return;
    let w = 0;
    setInterval(() => {
      el.classList.add('is-out');
      setTimeout(() => { w = (w + 1) % words.length; el.textContent = words[w]; el.classList.remove('is-out'); }, 250);
    }, every);
  };
  rotate($('#swap'), ['brand', 'event', 'flyer', 'logo'], 2200);
  const greet = $('#greet');
  if (greet && S.greetings && S.greetings.length) { greet.textContent = S.greetings[0]; rotate(greet, S.greetings, 1800); }

  /* ---------- featured plugin (home) ---------- */
  const pluginEl = $('#plugin');
  const P = { ...(S.plugin || {}) };
  ['link', 'demo'].forEach((k) => { P[k] = httpsUrl(P[k]); });
  ['image', 'video'].forEach((k) => { P[k] = safeUrl(P[k]); });
  if (pluginEl && P.show) {
    const ph = (val, text) => (val ? esc(val) : `<span class="ph">${esc(text)}</span>`);
    const feats = (P.features && P.features.length) ? P.features : ['', '', ''];
    const mediaHtml = P.video
      ? `<video src="${esc(P.video)}" ${P.image ? `poster="${esc(P.image)}"` : ''} autoplay muted loop playsinline preload="metadata"></video>`
      : P.image
        ? `<img src="${esc(P.image)}" alt="${esc(P.name || 'Plugin')} preview" loading="lazy">`
        : placeholder('Add plugin cover or demo video');
    const buy = P.link
      ? `<a class="btn btn-dark" href="${esc(P.link)}" target="_blank" rel="noopener">Get it${P.price ? ` — ${esc(P.price)}` : ''} ↗</a>`
      : `<a class="btn btn-dark" href="${waLink(`Hi Asit, please tell me when ${P.name || 'your new plugin'} is available.`)}" target="_blank" rel="noopener">Notify me ↗</a>`;
    pluginEl.innerHTML = `
      <div class="plugin reveal">
        <div class="plugin-copy">
          <div class="plugin-tags">
            <span class="plugin-badge"><i aria-hidden="true"></i>${esc(P.badge || 'New plugin')}</span>
            <span class="plugin-soft">${ph(P.software, 'Software')}</span>
          </div>
          <h2 class="plugin-name">${ph(P.name, 'Your plugin name')}</h2>
          <p class="plugin-tagline">${ph(P.tagline, 'One line about what it does and who it is for.')}</p>
          <ul class="plugin-feats">${feats.map((f, i) => `<li>${ph(f, `Key feature ${i + 1}`)}</li>`).join('')}</ul>
          <div class="plugin-actions">
            ${buy}
            ${P.demo ? `<a class="btn btn-line" href="${esc(P.demo)}" target="_blank" rel="noopener">Watch demo ▶</a>` : ''}
            <span class="plugin-price">${P.link ? '' : ph(P.price, 'Price')}</span>
          </div>
        </div>
        <div class="plugin-media${P.image && !P.video ? ' is-natural' : ''}">${mediaHtml}</div>
      </div>`;
    pluginEl.hidden = false;
  }

  /* statement with highlighted words */
  const statement = $('#statement');
  if (statement) statement.innerHTML = esc(S.statement || '').replace(/\*(.+?)\*/g, '<mark>$1</mark>');

  /* ---------- poster wall (home shows a few, work page shows all) ---------- */
  const wall = $('#wall');
  if (wall) {
    const limit = +(wall.dataset.limit || 0);
    const list = limit ? work.slice(0, limit) : work;
    const tpl = document.createElement('template');
    tpl.innerHTML = list.map((w) => `
      <a class="poster reveal" data-type="${esc(w.type)}" data-cat="${esc(w.category || '')}" href="${projectUrl(w)}" aria-label="${esc(w.title)}, ${esc(w.category || typeLabel[w.type] || w.type)} for ${esc(w.client)}">
        <div class="poster-frame${w.image && !w.video ? ' is-natural' : ''}">${media(w)}<span class="poster-view" aria-hidden="true">View ↗</span></div>
        <div class="poster-meta">
          <div><strong>${esc(w.title)}</strong><span>${esc(w.category || typeLabel[w.type] || w.type)} — ${esc(w.client)}</span></div>
        </div>
      </a>`).join('');
    const posters = [...tpl.content.children];

    let filter = 'all';
    let sub = 'all';
    let lastCols = 0;
    let lastSlider = null;
    const colCount = () => (window.innerWidth > 860 ? 3 : window.innerWidth > 560 ? 2 : 1);
    const shown = (p) => (filter === 'all' || p.dataset.type === filter) && (sub === 'all' || p.dataset.cat === sub);

    /* home page on phones: one poster per swipe */
    let dots = null;
    const updateDots = () => {
      if (!nav || nav.hidden) return;
      const best = currentIndex();
      const n = dots.children.length;
      [...dots.children].forEach((d, i) => d.classList.toggle('is-on', i === best));
      prevBtn.disabled = best === 0;
      nextBtn.disabled = best >= n - 1;
      if (hint && wall.scrollLeft > 24 && !hint.classList.contains('is-done')) { hint.classList.add('is-done'); hint.hidden = true; }
    };
    let nav = null, prevBtn = null, nextBtn = null, hint = null;
    const visPosters = () => posters.filter((p) => !p.classList.contains('is-hidden'));
    const currentIndex = () => {
      const vis = visPosters();
      const mid = wall.scrollLeft + wall.clientWidth / 2;
      let best = 0, bestD = Infinity;
      vis.forEach((p, i) => { const d = Math.abs(p.offsetLeft - wall.offsetLeft + p.offsetWidth / 2 - mid); if (d < bestD) { bestD = d; best = i; } });
      return best;
    };
    const goTo = (i) => {
      const vis = visPosters();
      const p = vis[Math.max(0, Math.min(vis.length - 1, i))];
      if (!p) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      wall.scrollTo({ left: p.offsetLeft - wall.offsetLeft - (wall.clientWidth - p.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    const buildDots = (count) => {
      if (!nav) {
        nav = document.createElement('div');
        nav.className = 'wall-nav';
        const arrow = (dir, label) => `<button class="wall-arrow" type="button" data-dir="${dir}" aria-label="${label}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
        nav.innerHTML = `${arrow(-1, 'Previous poster')}<div class="wall-dots" aria-hidden="true"></div>${arrow(1, 'Next poster')}`;
        wall.after(nav);
        dots = $('.wall-dots', nav);
        [prevBtn, nextBtn] = $$('.wall-arrow', nav);
        prevBtn.addEventListener('click', () => goTo(currentIndex() - 1));
        nextBtn.addEventListener('click', () => goTo(currentIndex() + 1));
        hint = document.createElement('p');
        hint.className = 'wall-hint';
        hint.innerHTML = 'Swipe <span aria-hidden="true">→</span>';
        nav.after(hint);
      }
      dots.innerHTML = count > 1 ? Array.from({ length: count }, () => '<i></i>').join('') : '';
      nav.hidden = count < 2;
      hint.hidden = count < 2 || hint.classList.contains('is-done');
      updateDots();
    };
    wall.addEventListener('scroll', () => requestAnimationFrame(updateDots), { passive: true });

    const layoutWall = (force) => {
      const n = colCount();
      const slider = !!limit && n === 1;
      if (!force && n === lastCols && slider === lastSlider) return;
      lastCols = n; lastSlider = slider;
      wall.classList.toggle('is-slider', slider);
      if (slider) {
        posters.forEach((p) => p.classList.toggle('is-hidden', !shown(p)));
        wall.replaceChildren(...posters);
        wall.scrollLeft = 0;
        buildDots(posters.filter((p) => !p.classList.contains('is-hidden')).length);
        return;
      }
      if (nav) { nav.hidden = true; hint.hidden = true; }
      const cols = Array.from({ length: n }, (_, c) => {
        const col = document.createElement('div');
        col.className = 'wall-col' + (n > 1 && c === 1 ? ' is-offset' : '');
        return col;
      });
      let k = 0;
      posters.forEach((p) => {
        const show = shown(p);
        p.classList.toggle('is-hidden', !show);
        if (show) { cols[k % n].appendChild(p); k++; } else { cols[0].appendChild(p); }
      });
      wall.replaceChildren(...cols);
    };
    layoutWall(true);
    window.addEventListener('resize', () => layoutWall(false));

    /* second row of filters: sub-categories of the chosen type (Work page) */
    const subBox = $('#subfilters');
    const renderSub = () => {
      if (!subBox) return;
      const cats = [...new Set(list.filter((w) => filter !== 'all' && w.type === filter && w.category).map((w) => w.category))];
      if (cats.length < 2) { subBox.hidden = true; subBox.innerHTML = ''; return; }
      subBox.hidden = false;
      subBox.innerHTML = ['All', ...cats].map((c, i) => `<button class="subchip${i === 0 ? ' is-active' : ''}" data-sub="${i === 0 ? 'all' : esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');
      $$('.subchip', subBox).forEach((btn) => btn.addEventListener('click', () => {
        $$('.subchip', subBox).forEach((c) => { c.classList.toggle('is-active', c === btn); c.setAttribute('aria-pressed', c === btn); });
        sub = btn.dataset.sub;
        layoutWall(true);
        posters.forEach((p) => p.classList.add('is-in'));
      }));
    };

    const chips = $$('.chip[data-filter]');
    // A type with no designs yet (for example Motion or Logos) gets no filter button.
    chips.forEach((chip) => { const f = chip.dataset.filter; chip.hidden = f !== 'all' && !work.some((w) => w.type === f); });
    chips.forEach((chip) => {
      const f = chip.dataset.filter;
      chip.addEventListener('click', () => {
        chips.forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', c === chip); });
        filter = f;
        sub = 'all';
        renderSub();
        layoutWall(true);
        posters.forEach((p) => p.classList.add('is-in'));
      });
    });
    const total = $('#work-total');
    if (total) total.textContent = pad2(work.length);
  }

  /* ---------- project page ---------- */
  const proj = $('#project');
  if (proj) {
    const want = new URLSearchParams(location.search).get('p');
    const idx = Math.max(0, work.findIndex((w) => w.slug === want));
    const w = work[idx];
    const next = work[(idx + 1) % work.length];
    const prev = work[(idx - 1 + work.length) % work.length];
    if (w) {
      document.title = `${w.title} | Designer Asit`;
      $('#p-kicker').textContent = `Project ${pad2(w.n)} / ${pad2(work.length)}`;
      $('#p-title').textContent = w.title;
      $('#p-meta').innerHTML = [
        ['Client', w.client],
        ['Type', typeLabel[w.type] || w.type],
        ['Year', w.year],
        ['Delivered', 'Feed + story sizes']
      ].filter(([, v]) => v).map(([k, v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
      $('#p-media').innerHTML = media(w, { eager: true, controls: !!w.video });
      $('#p-media').classList.toggle('is-natural', !!(w.image && !w.video));
      $('#p-about').textContent = w.about || (S.typeAbout && S.typeAbout[w.type]) || '';
      const gallery = (w.gallery || []).filter(Boolean);
      $('#p-gallery').innerHTML = gallery.map((src, g) => `<figure class="reveal"><img src="${esc(src)}" alt="${esc(w.title)}, image ${g + 2}" loading="lazy"></figure>`).join('');
      if (!gallery.length) $('#p-gallery').remove();
      $('#p-book').href = waLink(`Hi Asit, I saw "${w.title}" on your website. I'd like something similar.`);
      $('#p-next').href = projectUrl(next);
      $('#p-next-title').textContent = next.title;
      $('#p-next-type').textContent = `${typeLabel[next.type] || next.type} — ${next.client}`;
      $('#p-prev').href = projectUrl(prev);
    }
  }

  /* ---------- line-up (services) ---------- */
  const lineup = $('#lineup-list');
  if (lineup) {
    lineup.innerHTML = (S.services || []).map((s, i) => `
      <a class="act reveal ${s.headliner ? 'is-headliner' : ''}" href="${waLink(`Hi Asit, I'm interested in the ${s.name} package.`)}" target="_blank" rel="noopener">
        <span class="act-no" aria-hidden="true">—</span>
        <span class="act-name">${s.headliner ? '<span class="headliner-badge">Headliner</span><br>' : ''}${esc(s.name)}<small class="act-note">${esc(s.note)}</small></span>
        <span class="act-feats">${(s.features || []).map((f) => `<span>${esc(f)}</span>`).join('')}</span>
        <span class="act-side"><span class="act-price">${s.price ? esc(s.price) : 'DM for price'}</span><span class="act-go" aria-hidden="true">↗</span></span>
      </a>`).join('');
  }

  const settimes = $('#settimes');
  if (settimes) {
    settimes.innerHTML = (S.process || []).map((p) => `
      <li class="slot reveal"><span class="slot-time">${esc(p.time || '')}</span><h3>${esc(p.step)}</h3><p>${esc(p.text)}</p></li>`).join('');
  }

  const faq = $('#faq');
  if (faq) {
    faq.innerHTML = (S.faq || []).map((f, i) => `
      <details class="faq-item reveal"${i === 0 ? ' open' : ''}>
        <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
        <p>${esc(f.a)}</p>
      </details>`).join('');
  }

  /* ---------- shop ---------- */
  // The free pack zip. A normal public file, so the email box is a sign-up step, not a lock.
  const packFile = (() => { const f = String(get('freePack.file') || ''); return /^downloads\/[\w.-]+\.zip$/.test(f) ? f : ''; })();
  const shop = $('#shop-list');
  if (shop) {
    const limit = +(shop.dataset.limit || 0);
    const full = shop.dataset.full === 'true';
    const items = limit ? (S.shop || []).slice(0, limit) : (S.shop || []);
    shop.innerHTML = items.map((item) => {
      const p = { ...item, link: httpsUrl(item.link), image: safeUrl(item.image) };
      const img = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)} preview" loading="lazy">` : placeholder('Add product preview');
      const free = !!p.free && !!packFile;   // the free pack: card jumps to the email box
      const price = free ? '<span class="product-price">Free</span>' : p.link ? `<span class="product-price">${p.price ? esc(p.price) : 'Buy'}</span>` : '<span class="product-price is-soon">Coming soon</span>';
      const desc = full && p.desc ? `<p class="product-desc">${esc(p.desc)}</p>` : '';
      const cta = full ? `<span class="product-cta">${free ? 'Get it free ↓' : p.link ? 'Get it ↗' : 'Notify me ↗'}</span>` : '';
      const inner = `<div class="product-img">${img}<span class="tag">${esc(p.tag)}</span></div><div class="product-row"><h3>${esc(p.name)}</h3>${price}</div>${desc}${cta}`;
      const href = p.link ? esc(p.link) : (full ? waLink(`Hi Asit, please tell me when the "${p.name}" is available.`) : '');
      if (free) return `<a class="product reveal" data-tag="${esc(p.tag)}" href="${full ? '' : 'shop.html'}#free-pack">${inner}</a>`;
      return href
        ? `<a class="product reveal" data-tag="${esc(p.tag)}" href="${href}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="product reveal" data-tag="${esc(p.tag)}">${inner}</div>`;
    }).join('');

    const shopFilters = $('#shop-filters');
    if (shopFilters) {
      const tags = [...new Set(items.map((p) => p.tag).filter(Boolean))];
      shopFilters.hidden = tags.length < 2;   // nothing to filter with a single kind of product
      shopFilters.innerHTML = ['All', ...tags].map((t, i) => `<button class="chip${i === 0 ? ' is-active' : ''}" data-tag="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');
      $$('.chip', shopFilters).forEach((chip) => chip.addEventListener('click', () => {
        $$('.chip', shopFilters).forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', c === chip); });
        $$('.product', shop).forEach((p) => {
          const show = chip.dataset.tag === 'All' || p.dataset.tag === chip.dataset.tag;
          p.hidden = !show;
          if (show) p.classList.add('is-in');
        });
      }));
    }
  }

  const shopSteps = $('#shop-steps');
  if (shopSteps) {
    shopSteps.innerHTML = (S.shopSteps || []).map((s, i) => `
      <article class="approach-card reveal"><span>${pad2(i + 1)}</span><h3>${esc(s.step)}</h3><p>${esc(s.text)}</p></article>`).join('');
  }

  /* ---------- free pack: email form -> download page ---------- */
  // The zip is a normal public file, so this is a sign-up step, not a lock.
  const FP_FLAG = 'da.freepack';
  const fp = $('#freepack-form');
  if (fp) {
    const action = httpsUrl(get('freePack.formAction'));
    if (action) fp.action = action;
    fp.addEventListener('submit', (e) => {
      const mail = $('#fp-email').value.trim();
      if (!action) e.preventDefault();   // with an email-list form set, the sign-up opens in a new tab
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { e.preventDefault(); $('#fp-email').focus(); return; }
      if (!packFile) { if (!action) window.open(waLink(`Hi Asit, please send me the free flyer pack. My email: ${mail}`), '_blank', 'noopener'); return; }
      try { sessionStorage.setItem(FP_FLAG, '1'); } catch (err) {}
      setTimeout(() => { location.href = 'download.html'; }, action ? 400 : 0);
    });
  }

  const dl = $('#dl-pack');
  if (dl) {
    let asked = false;
    try { asked = sessionStorage.getItem(FP_FLAG) === '1'; } catch (err) {}
    const link = $('#dl-link');
    if (asked && packFile) {
      link.href = packFile;
      link.setAttribute('download', '');
      $('#dl-info').textContent = get('freePack.fileInfo') || '';
      $('#dl-ready').hidden = false;
      setTimeout(() => link.click(), 900);   // starts the download; the button stays as a fallback
    } else $('#dl-ask').hidden = false;
  }

  /* ---------- reviews / Google rating ---------- */
  const reviews = $('#reviews-list');
  if (reviews) {
    const list = (S.reviews || []).filter((r) => r && r.quote);
    const badge = $('#google-badge');
    if (list.length) {
      const gIcon = '<svg class="g-icon" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
      reviews.innerHTML = list.map((r) => {
        const stars = Math.max(0, Math.min(5, +r.stars || 5));
        const fromGoogle = (r.source || 'google') === 'google';
        return `
        <figure class="review reveal${fromGoogle ? ' is-google' : ''}">
          <div class="review-top">
            <span class="review-stars" aria-label="${stars} out of 5 stars">${'★'.repeat(stars)}<span class="review-stars-off">${'★'.repeat(5 - stars)}</span></span>
            ${fromGoogle ? `<span class="review-source">${gIcon}<span>Google</span></span>` : ''}
          </div>
          <blockquote>${esc(r.quote)}</blockquote>
          <figcaption><i aria-hidden="true">${esc((r.name || '?').trim().charAt(0).toUpperCase())}</i><div><strong>${esc(r.name)}</strong><span>${esc(r.role || (fromGoogle ? 'Google review' : ''))}</span></div></figcaption>
        </figure>`;
      }).join('');
      if (badge && S.googleRating) {
        badge.href = httpsUrl(S.mapLink) || '#';
        $('#g-rating').textContent = S.googleRating;
        $('#g-count').textContent = S.googleReviews || '';
      } else if (badge) badge.remove();
    } else {
      if (badge) badge.remove();
      if (S.googleRating) {
        reviews.classList.add('is-rating');
        reviews.innerHTML = `<a class="rating-card reveal" href="${esc(httpsUrl(S.mapLink) || '#')}" target="_blank" rel="noopener">
          <span class="rating-num">${esc(S.googleRating)}</span>
          <span class="rating-body">
            <span class="rating-stars" aria-hidden="true">★★★★★</span>
            <span class="rating-text">Rated ${esc(S.googleRating)} out of 5 by ${esc(S.googleReviews || '')} clients on Google</span>
            <span class="rating-cta">Read the reviews ↗</span>
          </span>
        </a>`;
      } else {
        reviews.closest('section').remove();
      }
    }
  }

  /* ---------- about bits ---------- */
  const aboutCopy = $('#about-copy');
  if (aboutCopy) aboutCopy.innerHTML = (S.about || []).map((p) => `<p>${esc(p)}</p>`).join('');
  $$('.js-photo').forEach((el) => { el.innerHTML = safeUrl(S.photo) ? `<img src="${esc(safeUrl(S.photo))}" alt="Asit" loading="lazy">` : placeholder('Add your photo'); });
  const igPersonal = $('#ig-personal-link');
  if (igPersonal) {
    if (S.instagramPersonal) { igPersonal.href = `https://www.instagram.com/${handle(S.instagramPersonal)}`; igPersonal.textContent = `@${handle(S.instagramPersonal)}`; }
    else igPersonal.remove();
  }
  const tools = $('#tools');
  if (tools) tools.innerHTML = (S.tools || []).map((t) => `<li class="reveal">${esc(t)}</li>`).join('');
  const approach = $('#approach');
  if (approach) {
    approach.innerHTML = (S.approach || []).map((a, i) => `
      <article class="approach-card reveal"><span>${pad2(i + 1)}</span><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></article>`).join('');
  }
  const skills = $('#skills');
  if (skills) {
    skills.innerHTML = (S.services || []).map((s, i) => `<li class="reveal"><span>${pad2(i + 1)}</span>${esc(s.name)}</li>`).join('');
  }

  /* ---------- studio / contact ---------- */
  const mail = $('#email-link');
  if (mail) { if (S.email) mail.href = `mailto:${encodeURI(String(S.email).trim())}`; else mail.closest('li').remove(); }
  const hours = $('[data-text="hours"]');
  if (hours && !S.hours) hours.closest('li').remove();
  const frame = $('#map-frame');
  if (frame) { if (httpsUrl(S.mapEmbed)) frame.src = httpsUrl(S.mapEmbed); else frame.closest('.venue-map').remove(); }

  const form = $('#enquiry');
  if (form) {
    const svc = $('#f-service');
    svc.innerHTML = '<option value="">Choose one</option>' + (S.services || []).map((s) => `<option>${esc(s.name)}</option>`).join('') + '<option>Something else</option>';
    const err = $('#f-error');
    form.addEventListener('input', () => { err.textContent = ''; });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (id) => $(id).value.trim();
      if (!v('#f-name')) { err.textContent = 'Add your name first.'; $('#f-name').focus(); return; }
      if (!v('#f-service')) { err.textContent = 'Choose what you need.'; svc.focus(); return; }
      const lines = [
        `Hi Asit, I'm ${v('#f-name')}.`,
        `I need: ${v('#f-service')}`,
        v('#f-brand') && `Event / brand: ${v('#f-brand')}`,
        v('#f-date') && `Needed by: ${v('#f-date')}`,
        v('#f-msg') && `\n${v('#f-msg')}`
      ].filter(Boolean);
      window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    });
  }

  /* ---------- blog ---------- */
  const POSTS = window.POSTS || [];
  const CATS = window.POST_CATEGORIES || [...new Set(POSTS.map((p) => p.category))];
  const fmtDate = (d) => { try { return new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return d; } };
  const postUrl = (p) => `post.html?p=${encodeURIComponent(p.slug)}`;
  const markSvg = '<svg viewBox="0 0 1180 1120" aria-hidden="true"><path d="M18 1103 L629 18 L842 446 L529 641 L714 450 L499 450 L268 846 L879 540 L1160 1103 L780 1103 L978 1011 L819 707 Z"/></svg>';
  const postCover = (p, big) => {
    if (safeUrl(p.cover)) return `<div class="post-cover"><img src="${esc(safeUrl(p.cover))}" alt="" loading="${big ? 'eager' : 'lazy'}"></div>`;
    const tone = Math.max(0, CATS.indexOf(p.category)) % 4;
    return `<div class="post-cover is-text tone-${tone}">
      <span class="pc-cat">${esc(p.category)}</span>
      <span class="pc-no">No. ${pad2(POSTS.length - POSTS.indexOf(p))}</span>
      <span class="pc-mark">${markSvg}</span>
    </div>`;
  };
  const postMeta = (p) => `<span class="pm-cat">${esc(p.category)}</span><span>${esc(fmtDate(p.date))}</span><span>${esc(p.read || 2)} min read</span>`;
  const postCard = (p, featured) => `
    <a class="post-card reveal${featured ? ' is-featured' : ''}" href="${postUrl(p)}" data-cat="${esc(p.category)}">
      ${postCover(p, featured)}
      <div class="post-card-body">
        <p class="post-card-meta">${postMeta(p)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="post-card-excerpt">${esc(p.excerpt)}</p>
        <span class="post-card-cta">Read post ↗</span>
      </div>
    </a>`;

  const blogList = $('#blog-list');
  if (blogList) {
    const featured = $('#blog-featured');
    const empty = $('#blog-empty');
    const total = $('#post-total');
    if (total) {
      total.textContent = pad2(POSTS.length);
      if (POSTS.length === 1 && total.nextSibling) total.nextSibling.textContent = ' post';
    }
    const render = (cat) => {
      const all = cat === 'All';
      const list = all ? POSTS.slice(1) : POSTS.filter((p) => p.category === cat);
      featured.innerHTML = all && POSTS[0] ? postCard(POSTS[0], true) : '';
      blogList.innerHTML = list.map((p) => postCard(p, false)).join('');
      empty.hidden = !!(list.length || (all && POSTS.length));
      $$('.post-card', document).forEach((c) => requestAnimationFrame(() => c.classList.add('is-in')));
    };
    const filters = $('#blog-filters');
    filters.innerHTML = ['All', ...CATS].map((c, i) => `<button class="chip${i === 0 ? ' is-active' : ''}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');
    $$('.chip', filters).forEach((chip) => chip.addEventListener('click', () => {
      $$('.chip', filters).forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', c === chip); });
      render(chip.dataset.cat);
    }));
    render('All');
  }

  const homePosts = $('#home-posts');
  if (homePosts) {
    if (POSTS.length) homePosts.innerHTML = POSTS.slice(0, 3).map((p) => postCard(p, false)).join('');
    else homePosts.closest('section').remove();
  }

  const postEl = $('#post');
  if (postEl && POSTS.length) {
    const want = new URLSearchParams(location.search).get('p');
    const p = POSTS.find((x) => x.slug === want) || POSTS[0];
    document.title = `${p.title} | Designer Asit`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', p.excerpt || '');
    $('#post-meta').innerHTML = postMeta(p);
    $('#post-title').textContent = p.title;
    $('#post-excerpt').textContent = p.excerpt || '';
    $('#post-cover').innerHTML = postCover(p, true);
    /* escape first, then allow **bold** and turn "A > B" menu paths into arrows */
    const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/ &gt; /g, ' <i class="post-arrow" aria-hidden="true">›</i> ');
    $('#post-body').innerHTML = (p.body || []).map((b) => {
      if (typeof b === 'string') return `<p>${rich(b)}</p>`;
      if (b.feature) return `<header class="post-feature">
        <h2><span class="pf-no">${esc(b.n || '')}</span>${esc(b.feature)}</h2>
        <p class="pf-tags">${b.app ? `<span>${esc(b.app)}</span>` : ''}${b.cost ? `<span class="${/^no /i.test(b.cost) ? '' : 'is-paid'}">${esc(b.cost)}</span>` : ''}</p>
        ${b.where ? `<p class="pf-where"><span>Where to find it</span><b>${rich(b.where)}</b></p>` : ''}
      </header>`;
      if (b.h) return `<h2>${esc(b.h)}</h2>`;
      if (b.steps) return `<ol class="post-steps">${b.steps.map((li) => `<li>${rich(li)}</li>`).join('')}</ol>`;
      if (b.list) return `<ul>${b.list.map((li) => `<li>${rich(li)}</li>`).join('')}</ul>`;
      if (b.tip) return `<aside class="post-tip"><strong>Tip</strong><p>${rich(b.tip)}</p></aside>`;
      if (b.warn) return `<aside class="post-warn"><strong>Watch out</strong>${b.title ? `<b>${esc(b.title)}</b>` : ''}<p>${rich(b.warn)}</p></aside>`;
      if (b.link) return httpsUrl(b.link) ? `<p><a href="${esc(httpsUrl(b.link))}" target="_blank" rel="noopener">${esc(b.label || b.link)} ↗</a></p>` : '';
      if (b.quote) return `<blockquote>${esc(b.quote)}</blockquote>`;
      if (safeUrl(b.img)) return `<figure><img src="${esc(safeUrl(b.img))}" alt="${esc(b.caption || '')}" loading="lazy">${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
      return '';
    }).join('');
    $('#share-wa').href = `https://wa.me/?text=${encodeURIComponent(`${p.title} — ${location.href}`)}`;
    const copyBtn = $('#share-copy');
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); copyBtn.textContent = 'Link copied ✓'; }
      catch (e) { copyBtn.textContent = 'Copy the address bar'; }
      setTimeout(() => { copyBtn.textContent = 'Copy link'; }, 2200);
    });
    const others = POSTS.filter((x) => x !== p);
    const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 3);
    const rel = $('#post-related');
    if (related.length) rel.innerHTML = related.map((x) => postCard(x, false)).join('');
    else rel.closest('section').remove();
  }

  /* ---------- reveal on scroll ---------- */
  const targets = [...$$('.reveal'), ...(statement ? [statement] : [])];
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- custom cursor over work (mouse only) ---------- */
  const cursor = $('#cursor');
  if (cursor) {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
      let x = 0, y = 0, cx = 0, cy = 0, running = false;
      const loop = () => {
        cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
        cursor.style.transform = `translate(${cx}px, ${cy}px)`;
        if (Math.abs(x - cx) > 0.3 || Math.abs(y - cy) > 0.3) requestAnimationFrame(loop); else running = false;
      };
      document.addEventListener('mousemove', (e) => {
        x = e.clientX; y = e.clientY;
        cursor.classList.add('is-on');
        cursor.classList.toggle('is-view', !!e.target.closest('.poster, .next-project'));
        if (!running) { running = true; requestAnimationFrame(loop); }
      });
      document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
    } else {
      cursor.remove();
    }
  }
})();
