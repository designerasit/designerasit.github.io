/*
  Shared header and footer for every page.
  Edit the menu here once and it changes on all pages.
*/
(function () {
  /* Partial clickjacking guard. GitHub Pages cannot send X-Frame-Options / frame-ancestors headers,
     so if another site loads this one inside a frame we break out, or hide the page if we can't. */
  if (window.top !== window.self) {
    let sameSite = false;
    try { sameSite = window.top.location.origin === window.location.origin; } catch (e) { sameSite = false; }
    if (!sameSite) {
      document.documentElement.style.display = 'none';
      try { window.top.location = window.location.href; } catch (e) { /* stay hidden */ }
      return;
    }
  }

  const S = window.SITE || {};
  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const igHandle = String(S.instagram || '').replace(/[^\w.]/g, '');
  const mapLink = /^https:\/\//i.test(String(S.mapLink || '').trim()) ? String(S.mapLink).trim() : '';
  const page = document.body.dataset.page || '';
  const MARK = 'M18 1103 L629 18 L842 446 L529 641 L714 450 L499 450 L268 846 L879 540 L1160 1103 L780 1103 L978 1011 L819 707 Z';

  const menu = [
    { id: 'work', label: 'Work', href: 'work.html' },
    { id: 'services', label: 'Services', href: 'services.html' },
    { id: 'shop', label: 'Shop', href: 'shop.html' },
    { id: 'blog', label: 'Blog', href: 'blog.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  const header = document.getElementById('site-header');
  if (header) {
    header.outerHTML = `
      <div class="topbar">
        <span class="live"><i class="live-dot"></i><span data-text="status"></span></span>
        ${S.plugin && S.plugin.show && S.plugin.name ? `<a class="topbar-new" href="index.html#plugin"><b>New</b> ${esc(S.plugin.name)} ↗</a>` : ''}
        <span class="clock"><span id="clock">--:--</span> <span data-text="timezoneLabel"></span></span>
      </div>
      <header class="nav" id="top">
        <a class="brand" href="index.html" aria-label="Designer Asit home">
          <svg class="brand-logo" viewBox="0 0 1180 1120" aria-hidden="true"><path d="${MARK}"/></svg>
          <img class="brand-word" src="images/logo-wordmark.png" alt="" width="1620" height="170">
        </a>
        <nav class="nav-links" id="nav-links" aria-label="Main">
          ${menu.map((m, i) => `<a href="${m.href}"${page === m.id ? ' class="is-current" aria-current="page"' : ''}>${m.label}</a>`).join('')}
          <a class="btn btn-small" data-wa href="#">Book a design</a>
        </nav>
        <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
          <span></span><span></span>
        </button>
      </header>`;
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.outerHTML = `
      <footer class="footer">
        <div class="footer-grid">
          <div class="footer-col">
            <p class="kicker">Say hello</p>
            <a class="footer-cta" data-wa href="#">Book a design ↗</a>
          </div>
          <div class="footer-col">
            <p class="kicker">Pages</p>
            <a href="index.html">Home</a>
            ${menu.map((m) => `<a href="${m.href}">${m.label}</a>`).join('')}
          </div>
          <div class="footer-col">
            <p class="kicker">Follow</p>
            <a href="https://www.instagram.com/${igHandle}" target="_blank" rel="noopener">Instagram ↗</a>
            ${mapLink ? `<a href="${esc(mapLink)}" target="_blank" rel="noopener">Google Maps ↗</a>` : ''}
          </div>
          <div class="footer-col">
            <p class="kicker">Studio</p>
            <span>${esc(S.city || '')}</span>
            <a class="js-tel" href="#">${esc(S.phone || '')}</a>
          </div>
        </div>
        <div class="footer-big" aria-hidden="true">
          <svg class="footer-mark" viewBox="0 0 1180 1120"><path d="${MARK}"/></svg>
          <img class="footer-word" src="images/logo-wordmark.png" alt="" width="1620" height="170">
        </div>
        <div class="footer-row">
          <span>© <span id="year"></span> Designer Asit</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <button class="chat-float" id="chat-float" type="button" aria-label="Open live chat" hidden>
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M6 5h20a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H15l-6.4 4.8A1 1 0 0 1 7 27v-4H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm4 7.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/></svg>
      </button>
      <div class="cursor" id="cursor" aria-hidden="true"><span>View</span></div>`;
  }

  /* Crisp live chat: loads only when crispId is set in content.js.
     Crisp's own bubble is hidden; the lime button above opens the chat instead, so it matches the site. */
  const crispId = ((window.SITE && window.SITE.crispId) || '').trim();
  const chatBtn = document.getElementById('chat-float');
  if (chatBtn && /^[0-9a-f-]{36}$/i.test(crispId)) {
    window.$crisp = [
      ['safe', true],
      ['config', 'color:theme', ['black']],
      ['do', 'chat:hide'],
      ['on', 'chat:closed', () => { window.$crisp.push(['do', 'chat:hide']); chatBtn.hidden = false; }],
      ['on', 'chat:opened', () => { chatBtn.hidden = true; }],
      ['on', 'message:received', () => { window.$crisp.push(['do', 'chat:show']); window.$crisp.push(['do', 'chat:open']); }]
    ];
    window.CRISP_WEBSITE_ID = crispId;
    const s = document.createElement('script');
    s.src = 'https://client.crisp.chat/l.js';
    s.async = true;
    document.head.appendChild(s);
    chatBtn.hidden = false;
    chatBtn.addEventListener('click', () => {
      window.$crisp.push(['do', 'chat:show']);
      window.$crisp.push(['do', 'chat:open']);
    });
  }
})();
