'use strict';
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── 2 · A / A+ LARGE-TEXT TOGGLE ──────────────────────── */
const aaToggle = $('#aaToggle');
aaToggle.addEventListener('click', () => {
  const on = document.documentElement.classList.toggle('aa-plus');
  aaToggle.setAttribute('aria-pressed', String(on));
});

/* ── 3 · MOBILE DRAWER ─────────────────────────────────── */
const hamburger   = $('#hamburger');
const drawer      = $('#mobileDrawer');
const drawerBack  = $('#drawerBackdrop');
const drawerClose = $('#drawerClose');

function openDrawer() {
  drawer.hidden = false;
  drawerBack.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { drawerBack.style.opacity = '1'; }));
  document.body.classList.add('drawer-open');
  hamburger.setAttribute('aria-expanded', 'true');
}
function closeDrawer() {
  drawer.hidden = true;
  drawerBack.hidden = true;
  drawerBack.style.opacity = '0';
  document.body.classList.remove('drawer-open');
  hamburger.setAttribute('aria-expanded', 'false');
}
hamburger.addEventListener('click', openDrawer);
drawerClose.addEventListener('click', closeDrawer);
drawerBack.addEventListener('click', closeDrawer);
$$('.drawer-links a, .drawer-cta', drawer).forEach(a => a.addEventListener('click', closeDrawer));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); } });