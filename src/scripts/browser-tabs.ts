const tabsTile = document.querySelector<HTMLElement>('.tabs-tile')!;
const tabsTrigger = tabsTile.querySelector<HTMLButtonElement>('.tabs-trigger')!;
const browserTabs = tabsTile.querySelectorAll<HTMLButtonElement>('.browser-tab');
const tabsAddressHost = tabsTile.querySelector<HTMLElement>('.tabs-address-host')!;
const tabsAddressPath = tabsTile.querySelector<HTMLElement>('.tabs-address-path')!;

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

tabsTrigger.addEventListener('click', () => {
  showTabs(!tabsTile.hasAttribute('data-expanded'));
});
for (const tab of browserTabs) {
  tab.addEventListener('click', () => selectBrowserTab(tab));
}
let pointerInsideTabs = false;

tabsTile.addEventListener('focusout', ({ relatedTarget }) => {
  // A click inside the preview can clear focus without focusing the clicked control.
  if (relatedTarget === null && pointerInsideTabs) return;
  if (!(relatedTarget instanceof Node) || !tabsTile.contains(relatedTarget)) showTabs(false);
});
document.addEventListener('pointerdown', ({ target }) => {
  pointerInsideTabs = target instanceof Node && tabsTile.contains(target);
  if (!pointerInsideTabs) showTabs(false);
});
document.addEventListener('pointerup', () => { pointerInsideTabs = false; });
document.addEventListener('pointercancel', () => { pointerInsideTabs = false; });
window.addEventListener('blur', () => {
  pointerInsideTabs = false;
  showTabs(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !tabsTile.hasAttribute('data-expanded')) return;
  if (tabsTile.contains(document.activeElement)) tabsTrigger.focus();
  showTabs(false);
});
