const tabsTile = document.querySelector<HTMLElement>('.tabs-tile')!;
const tabsTrigger = tabsTile.querySelector<HTMLButtonElement>('.tabs-trigger')!;
const browserTabs = tabsTile.querySelectorAll<HTMLButtonElement>('.browser-tab');
const tabsAddressHost = tabsTile.querySelector<HTMLElement>('.tabs-address-host')!;
const tabsAddressPath = tabsTile.querySelector<HTMLElement>('.tabs-address-path')!;
let tabsPinned = false;

function selectBrowserTab(selected: HTMLButtonElement) {
  for (const tab of browserTabs) {
    const active = tab === selected;
    tab.setAttribute('aria-pressed', String(active));
    const page = document.getElementById(tab.getAttribute('aria-controls') ?? '');
    if (!page) continue;
    page.hidden = !active;
    if (active && page.dataset.url) {
      const url = new URL(page.dataset.url);
      tabsAddressHost.textContent = url.host;
      tabsAddressPath.textContent = url.pathname === '/' ? '' : url.pathname;
    }
  }
}

function showTabs(expanded: boolean) {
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
  if (!(event.relatedTarget instanceof Node && tabsTile.contains(event.relatedTarget)) && !tabsTile.matches(':hover')) closeTabs();
});
document.addEventListener('pointerdown', event => {
  if (event.target instanceof Node && !tabsTile.contains(event.target)) closeTabs();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !tabsTile.hasAttribute('data-expanded')) return;
  if (tabsTile.contains(document.activeElement)) tabsTrigger.focus();
  closeTabs();
});
