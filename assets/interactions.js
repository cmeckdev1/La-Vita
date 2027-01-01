const layoutHeader = document.querySelector('.site-header');
const layoutMenu = layoutHeader?.querySelector('.menu-toggle');
const setMenu = (open) => {
  layoutHeader.classList.toggle('open', open);
  layoutMenu.setAttribute('aria-expanded', String(open));
  if (!open) layoutHeader.querySelectorAll('.nav-group details').forEach(item => item.open = false);
};
layoutMenu?.addEventListener('click', () => setMenu(!layoutHeader.classList.contains('open')));
layoutHeader?.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !layoutHeader) return;
  const group = layoutHeader.querySelector('.nav-group details[open]');
  if (group) { group.open = false; group.querySelector('summary').focus(); return; }
  if (layoutHeader.classList.contains('open')) { setMenu(false); layoutMenu.focus(); }
});
document.addEventListener('click', event => {
  if (layoutHeader && !layoutHeader.contains(event.target)) setMenu(false);
});

const filters = document.querySelectorAll('[data-gallery-filter]');
const galleryCards = document.querySelectorAll('[data-gallery-category]');
const galleryCount = document.querySelector('[data-gallery-count]');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.galleryFilter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let shown = 0;
  galleryCards.forEach(card => {
    card.hidden = category !== 'all' && !card.dataset.galleryCategory.split(' ').includes(category);
    if (!card.hidden) shown += 1;
  });
  galleryCount.textContent = shown + (shown === 1 ? ' visual' : ' visuals');
}));
const viewer = document.querySelector('#gallery-viewer');
let viewerTrigger;
document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => {
  const photo = button.closest('.gallery-card').querySelector('img');
  const enlarged = viewer.querySelector('img');
  enlarged.src = photo.src;
  enlarged.alt = photo.alt;
  viewer.querySelector('#viewer-title').textContent = button.querySelector('h3').textContent;
  viewerTrigger = button;
  viewer.showModal();
}));
viewer?.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer?.addEventListener('close', () => viewerTrigger?.focus());
document.querySelector('[data-enquiry]')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector('[role=status]').textContent = 'Preview complete. No enquiry was sent.';
});
const selector = document.querySelector('[data-service-select]');
if (selector) {
  const scope = new URLSearchParams(location.search).get('service');
  if (Array.from(selector.options).some(option => option.value === scope)) selector.value = scope;
}
