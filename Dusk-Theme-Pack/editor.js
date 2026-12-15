const app = appFor(location.href);
let theme;
function render() {
  const editing = /\/d\/[^/]+\/(edit|view|copy)(?:\/|$)/.test(location.pathname)
    || /\/create\/?$/.test(location.pathname);
  const root = document.documentElement;
  if (editing && modes.includes(theme) && !document.fullscreenElement) {
    root.dataset.duskTheme = theme;
  } else {
    root.removeAttribute('data-dusk-theme');
  }
}
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes[app]) {
    theme = changes[app].newValue ?? defaults[app];
    render();
  }
});
chrome.storage.local.get(defaults).then(values => {
  theme ??= values[app];
  render();
});
document.addEventListener('fullscreenchange', render);
window.addEventListener('pageshow', render);
window.navigation?.addEventListener('currententrychange', render);
