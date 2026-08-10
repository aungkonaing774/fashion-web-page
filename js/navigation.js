export function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const topbar = document.querySelector('.topbar');
  if (!toggle || !topbar) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    topbar.classList.toggle('open');
  });
}
