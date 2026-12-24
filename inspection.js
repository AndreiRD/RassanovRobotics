'use strict';
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false); menu.focus();
  }
});
document.addEventListener('focusin', e => { if (!e.target.closest('header')) setMenu(false); });
