// ── NAV UNIVERSAL NEUROLUMENS ──────────────────────────────────
// El menú ya viene en el HTML de cada página (visible para Google sin JavaScript).
// Este script solo marca el enlace de la página actual.
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav-universal');
  if (!nav) return;
  const path = window.location.pathname;
  nav.querySelectorAll('.nav__links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || href === path + '.html') {
      link.style.color = '#c4a5ce';
      link.setAttribute('aria-current', 'page');
    }
  });
});
