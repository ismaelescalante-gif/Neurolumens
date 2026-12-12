// ── NAV UNIVERSAL NEUROLUMENS ──────────────────────────────────
// El menú viene en el HTML de cada página. Este script abre los submenús
// con teclado o toque, abre el menú en móvil y marca la página actual.
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav-universal');
  if (!nav) return;

  const toggle = nav.querySelector('.nav__toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  nav.querySelectorAll('.nav__caret').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const li = btn.closest('li');
      const open = li.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    nav.querySelectorAll('li.is-open').forEach(li => {
      li.classList.remove('is-open');
      const b = li.querySelector('.nav__caret');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  const path = window.location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  nav.querySelectorAll('.nav__links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) {
      link.style.color = '#c4a5ce';
      link.setAttribute('aria-current', 'page');
    }
  });
});
