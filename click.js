'use strict';

const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── 1 · FOOTER YEAR ───────────────────────────────────── */
$('#footerYear').textContent = new Date().getFullYear();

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
  requestAnimationFrame(() => requestAnimationFrame(() => {
    drawerBack.style.opacity = '1';
  }));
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
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeDrawer(); closeBooking(); }
});

/* ── 4 · SERVICE CATEGORY FILTER ───────────────────────── */
const pills = $$('.filter-pills .pill');
const cards = $$('#serviceGrid .service-card');
pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => { p.classList.toggle('is-active', p === pill); p.setAttribute('aria-pressed', String(p === pill)); });
    const want = pill.dataset.filter;
    cards.forEach(card => card.classList.toggle('is-hidden', want !== 'all' && card.dataset.category !== want));
  });
});

/* ── 5 · CALENDAR DATE-PICKER (December 2026) ──────────── */
const calGrid   = $('#calGrid');
const calStatus = $('#calStatus');
const year = 2026, month = 11; // December = month index 11
const workshopDays = { 3: '2 free workshops', 5: 'Gentle Park Stretch · 9:30', 7: 'Evening Calm Circle · 18:00', 10: '1:1 wellbeing drop-in', 12: 'Family stayed-play morning', 15: 'Winter Herb Gardening · 10:00' };

(function buildCalendar() {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
  const daysInMonth  = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < firstWeekday; i++) {
    const empty = document.createElement('span');
    empty.className = 'cal-day is-empty';
    calGrid.appendChild(empty);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const btn = document.createElement('button');
    btn.className = 'cal-day' + (workshopDays[d] ? ' has-event' : '') + (d === 3 ? ' is-selected' : '');
    btn.textContent = d;
    btn.setAttribute('role', 'gridcell');
    btn.setAttribute('aria-label', `${d} December 2026${workshopDays[d] ? ', workshop day' : ''}`);
    if (d === 3) btn.setAttribute('aria-selected', 'true');
    btn.addEventListener('click', () => {
      $$('.cal-day', calGrid).forEach(b => { b.classList.remove('is-selected'); b.removeAttribute('aria-selected'); });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-selected', 'true');
      calStatus.textContent = workshopDays[d]
        ? `${d} Dec — ${workshopDays[d]}`
        : `${d} Dec — no workshops, but drop-ins are always open`;
    });
    calGrid.appendChild(btn);
  }
})();

/* ── 6 · EVENT RAIL SCROLL ARROWS ──────────────────────── */
const rail = $('#eventRail');
$('#railNext').addEventListener('click', () => rail.scrollBy({ left: 290, behavior: 'smooth' }));
$('#railPrev').addEventListener('click', () => rail.scrollBy({ left: -290, behavior: 'smooth' }));

/* ── 7 · BOOKING WIZARD (3 STEPS) ──────────────────────── */
const modal       = $('#bookingModal');
const steps       = [$('#step1'), $('#step2'), $('#step3')];
const stepLabel   = $('#wizardStepLabel');
const modalTitle  = $('#wizardTitle');
const progress    = $('#progressFill');
const guestName   = $('#guestName');
const guestContact= $('#guestContact');
const wizardError = $('#wizardError');
const workshopMeta = {
  garden:  { name: 'Winter Herb Gardening', when: 'Thu 3 Dec · 10:00 · Courtyard Garden' },
  pottery: { name: 'Mindful Clay & Tea',    when: 'Thu 3 Dec · 14:00 · Bright Art Studio' },
  stretch: { name: 'Gentle Park Stretch',   when: 'Sat 5 Dec · 9:30 · Meadow Lawn' },
  even:    { name: 'Evening Calm Circle',   when: 'Mon 7 Dec · 18:00 · Quiet Lounge' },
};
const stepTitles = ['Choose your free session', 'Your details', 'You’re all booked in!'];

function showStep(index) {
  steps.forEach((s, i) => { s.hidden = i !== index; });
  stepLabel.textContent = `Step ${index + 1} of 3`;
  modalTitle.textContent = stepTitles[index];
  progress.style.width = ['33%', '66%', '100%'][index];
  if (index === 1) guestName.focus();
}
function openBooking(workshopKey) {
  if (workshopKey && workshopMeta[workshopKey]) {
    const radio = $(`input[name="workshop"][value="${workshopKey}"]`);
    if (radio) radio.checked = true;
  }
  wizardError.hidden = true;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  showStep(0);
}
function closeBooking() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
}
$$('[data-open-booking]').forEach(btn => btn.addEventListener('click', () => openBooking(btn.dataset.workshop)));
$('#wizardClose').addEventListener('click', closeBooking);
modal.addEventListener('click', e => { if (e.target === modal) closeBooking(); });

$('#toStep2').addEventListener('click', () => showStep(1));
$('#backToStep1').addEventListener('click', () => showStep(0));
$('#confirmBooking').addEventListener('click', () => {
  const name = guestName.value.trim();
  const contact = guestContact.value.trim();
  if (!name || !contact) { wizardError.hidden = false; return; }
  wizardError.hidden = true;
  const key = $('input[name="workshop"]:checked').value;
  $('#sumSession').textContent = workshopMeta[key].name;
  $('#sumWhen').textContent    = workshopMeta[key].when;
  $('#sumGuest').textContent   = `${name} · ${contact}`;
  $('#sumAccess').textContent  = $('#accessNeeds').checked ? 'Access needs noted — we’ll prepare support' : 'None';
  showStep(2);
});
$('#doneWizard').addEventListener('click', () => { closeBooking(); guestName.value = ''; guestContact.value = ''; $('#accessNeeds').checked = false; });

/* ── 8 · CONTACT FORM → INSTANT CONFIRMATION ───────────── */
const contactForm = $('#contactForm');
const formSuccess = $('#formSuccess');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
  formSuccess.hidden = false;
  contactForm.querySelectorAll('input, textarea').forEach(el => { el.value = ''; });
});

/* ── 9 · SCROLL REVEAL (fade-up) ───────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
$$('.reveal').forEach(el => revealObserver.observe(el));