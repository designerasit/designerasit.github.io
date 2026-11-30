/*
  Shared header and footer for every page.
  Edit the menu here once and it changes on all pages.
*/
(function () {
  const S = window.SITE || {};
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
        ${S.plugin && S.plugin.show && S.plugin.name ? `<a class="topbar-new" href="index.html#plugin"><b>New</b> ${S.plugin.name} ↗</a>` : ''}
        <span class="clock"><span id="clock">--:--</span> <span data-text="timezoneLabel"></span></span>
      </div>
      <header class="nav" id="top">
        <a class="brand" href="index.html" aria-label="Designer Asit home">
          <svg class="brand-logo" viewBox="0 0 1180 1120" aria-hidden="true"><path d="${MARK}"/></svg>
          <img class="brand-word" src="images/logo-wordmark.png" alt="" width="1620" height="170">
        </a>
        <nav class="nav-links" id="nav-links" aria-label="Main">
          ${menu.map((m, i) => `<a href="${m.href}"${page === m.id ? ' class="is-current" aria-current="page"' : ''}><sup>0${i + 1}</sup>${m.label}</a>`).join('')}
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
            <a href="https://www.instagram.com/${S.instagram}" target="_blank" rel="noopener">Instagram ↗</a>
            ${S.mapLink ? `<a href="${S.mapLink}" target="_blank" rel="noopener">Google Maps ↗</a>` : ''}
          </div>
          <div class="footer-col">
            <p class="kicker">Studio</p>
            <span>${S.city || ''}</span>
            <a class="js-tel" href="#">${S.phone || ''}</a>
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
      <a class="wa-float" data-wa href="#" aria-label="Message on WhatsApp">
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.3 14.3 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5Z"/></svg>
      </a>
      <div class="cursor" id="cursor" aria-hidden="true"><span>View</span></div>`;
  }
})();
