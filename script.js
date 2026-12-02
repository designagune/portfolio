const cells = document.createDocumentFragment();
for (let index = 0; index < 52 * 7; index++) {
  const week = Math.floor(index / 7);
  const day = index % 7;
  const rhythm = Math.sin(week * .43) + Math.cos(week * .21 + day * .54);
  const variation = ((index * 83) % 97) / 97;
  const strength = Math.floor(Math.max(0, Math.min(4, rhythm + variation * 3 - .3)));
  const square = document.createElement('span');
  if (strength) square.className = 'tone-' + strength;
  cells.append(square);
}
document.querySelector('.log-grid').append(cells);

const tabsTile = document.querySelector('.tabs-tile');
const tabsTrigger = tabsTile.querySelector('.tabs-trigger');
const browserTabs = tabsTile.querySelectorAll('.browser-tab');
const tabsAddressHost = tabsTile.querySelector('.tabs-address-host');
const tabsAddressPath = tabsTile.querySelector('.tabs-address-path');
let tabsPinned = false;

function selectBrowserTab(selected) {
  for (const tab of browserTabs) {
    const active = tab === selected;
    tab.setAttribute('aria-pressed', String(active));
    const page = document.getElementById(tab.getAttribute('aria-controls'));
    page.hidden = !active;
    if (active) {
      const url = new URL(page.dataset.url);
      tabsAddressHost.textContent = url.host;
      tabsAddressPath.textContent = url.pathname === '/' ? '' : url.pathname;
    }
  }
}

function showTabs(expanded) {
  if (expanded && !tabsTile.hasAttribute('data-expanded')) selectBrowserTab(browserTabs[0]);
  tabsTile.toggleAttribute('data-expanded', expanded);
  tabsTrigger.setAttribute('aria-expanded', String(expanded));
}

function closeTabs() {
  tabsPinned = false;
  showTabs(false);
}

tabsTile.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') showTabs(true);
});
tabsTile.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !tabsPinned) showTabs(false);
});
tabsTrigger.addEventListener('click', event => {
  if (tabsPinned || (event.detail === 0 && tabsTile.hasAttribute('data-expanded'))) {
    closeTabs();
    return;
  }
  tabsPinned = true;
  showTabs(true);
});
for (const tab of browserTabs) {
  tab.addEventListener('click', () => selectBrowserTab(tab));
}
tabsTile.addEventListener('focusout', event => {
  if (!tabsTile.contains(event.relatedTarget) && !tabsTile.matches(':hover')) closeTabs();
});
document.addEventListener('pointerdown', event => {
  if (!tabsTile.contains(event.target)) closeTabs();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !tabsTile.hasAttribute('data-expanded')) return;
  if (tabsTile.contains(document.activeElement)) tabsTrigger.focus();
  closeTabs();
});

const more = document.querySelector('.more');
document.addEventListener('click', event => {
  if (!more.contains(event.target) || event.target.closest('.more-menu a')) more.open = false;
  const link = event.target.closest('a[href^="#"]');
  if (link) openLinkedNote(link.hash);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && more.open) {
    more.open = false;
    more.querySelector('summary').focus();
  }
});

function openLinkedNote(hash = location.hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.matches('.note-entry')) target.open = true;
}

window.addEventListener('hashchange', () => openLinkedNote());
openLinkedNote();
