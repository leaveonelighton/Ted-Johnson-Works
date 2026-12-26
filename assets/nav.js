// Reorder shared navigation without removing page-specific destinations.
(() => {
  const nav = document.querySelector('header.site-header #primary-navigation.nav-links');
  const more = nav?.querySelector('details.more-works');
  const menu = more?.querySelector('.more-menu');
  if (!menu) return;
  const names = [['about.html','About Ted'],['stories.html','Stories'],['books.html','Books'],['photography.html','Photography'],['food-works.html','Food Works'],['index.html#tech','IT help'],['about.html#contact','Contact']];
  const anchors = Array.from(nav.querySelectorAll('a'));
  const primary = names.map(([path,label]) => {
    const dest = new URL('/'+path, location.origin);
    const link = anchors.find(a=>a.href===dest.href) || document.createElement('a');
    link.href=dest.href;
    link.textContent=label;
    return link;
  });
  for (const link of anchors) {
    if (primary.includes(link)) continue;
    if (link.pathname==='/index.html' && !link.hash) link.textContent='Home';
    if (!menu.contains(link)) menu.append(link);
  }
  nav.prepend(...primary);
  nav.append(more);
  const strip=document.querySelector('a.business-open-strip');
  if (strip && anchors.some(a=>a.href===strip.href)) strip.hidden=true;
  const style=document.createElement('style');
  style.textContent='a.business-open-strip[hidden]{display:none!important}@media(min-width:901px){header.site-header .site-shell.nav,header.site-header #primary-navigation{flex-wrap:wrap;gap:10px 16px}header.site-header #primary-navigation{font-size:15px}}';
  document.head.append(style);
})();
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-navigation');
  const more = document.querySelector('.more-works');
  if (!toggle || !nav) return;
  toggle.hidden = false;
  document.documentElement.classList.add('nav-ready');
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (more?.open) {
      more.open = false;
      more.querySelector('summary').focus();
    } else if (nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (more?.open && !more.contains(event.target)) more.open = false;
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
})();

// Load the shared, TJW-only analytics code on pages using the site navigation.
(() => {
  const tracker = document.createElement('script');
  tracker.src = '/assets/metricool-tracker.js';
  tracker.async = true;
  document.head.appendChild(tracker);
})();
