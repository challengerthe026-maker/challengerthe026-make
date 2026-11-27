'use strict';
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close menu' : 'Menu';
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = 'Menu';
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = 'Menu';
    menuButton.focus();
  }
});
const tools = document.querySelector('.contribution-tools');
const cards = [...document.querySelectorAll('.contribution')];
const search = document.querySelector('#contribution-search');
const filters = [...document.querySelectorAll('.filter')];
const resultCount = document.querySelector('#result-count');
const emptyMessage = document.querySelector('.no-results');
let activeFilter = 'All';
tools.hidden = false;
resultCount.hidden = false;
function filterContributions() {
  const query = search.value.trim().toLocaleLowerCase();
  let count = 0;
  for (const card of cards) {
    const matches = (activeFilter === 'All' || card.dataset.category === activeFilter) &&
      card.textContent.toLocaleLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) count++;
  }
  resultCount.textContent = 'Showing ' + count + ' of ' + cards.length + ' contributions';
  emptyMessage.hidden = count !== 0;
}
for (const button of filters) {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    for (const filter of filters) {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    }
    filterContributions();
  });
}
search.addEventListener('input', filterContributions);
const copyButton = document.querySelector('.copy-email');
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText('challengerthe026@gmail.com');
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Copy is unavailable. Select the email address above to copy it.';
    }
  });
}
if ('IntersectionObserver' in window) {
  const navLinks = [...nav.querySelectorAll('a')];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of navLinks) {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section').forEach(section => observer.observe(section));
}
