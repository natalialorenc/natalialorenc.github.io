// ---- Settings you might want to change ----
const CONTACT_EMAIL = 'hello@example.com'; // TODO: replace with your real email

// ---- Capabilities menu ----
document.querySelectorAll('[data-menu-toggle]').forEach((btn) => {
  const menu = document.getElementById(btn.getAttribute('aria-controls'));
  if (!menu) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.querySelector('[data-icon]').textContent = open ? '+' : '−';
    menu.hidden = open;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.click(); btn.focus(); }
  });
});

// ---- Filters (work type on capability pages, capability on the Lab page) ----
document.querySelectorAll('[data-filter-group]').forEach((group) => {
  const target = document.getElementById(group.dataset.filterGroup);
  const buttons = group.querySelectorAll('button[data-filter]');
  buttons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    target.querySelectorAll('[data-kind]').forEach((card) => {
      card.hidden = !(f === 'all' || card.dataset.kind.split(' ').includes(f));
    });
  }));
});

// ---- Contact form: opens the visitor's email app, pre-filled ----
const form = document.querySelector('[data-contact]');
if (form) {
  let topic = 'A role';
  form.querySelectorAll('.topics button').forEach((b) => b.addEventListener('click', () => {
    form.querySelectorAll('.topics button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    topic = b.textContent.trim();
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const msg = form.elements.message.value.trim();
    const subject = `Portfolio enquiry — ${topic}${name ? ' — ' + name : ''}`;
    const body = `${msg}\n\n— ${name}${email ? ' (' + email + ')' : ''}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const note = form.querySelector('[data-sent]');
    if (note) note.hidden = false;
  });
}
document.querySelectorAll('[data-email]').forEach((el) => {
  el.textContent = CONTACT_EMAIL;
  if (el.tagName === 'A') el.href = 'mailto:' + CONTACT_EMAIL;
});
