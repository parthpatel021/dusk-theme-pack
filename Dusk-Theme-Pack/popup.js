const tabs = [...document.querySelectorAll('button')];
const toggle = document.querySelector('[role=switch]');
const choices = document.querySelectorAll('[name=theme]');
const statusLine = document.querySelector('footer');
let app, settings;
function refresh() {
  const enabled = modes.includes(settings[app]);
  for (const tab of tabs) tab.setAttribute('aria-pressed', tab.value === app);
  const name = tabs.find(tab => tab.value === app).textContent;
  toggle.setAttribute('aria-label', 'Enable Dusk Theme Pack for ' + name);
  toggle.checked = enabled;
  for (const choice of choices) choice.checked = choice.value === settings[app];
  statusLine.textContent = enabled ? 'Only your view changes. Files stay original.' :
    'Off for ' + name + '. Choose a theme to enable.';
}
async function save(mode) {
  const update = {[app]:mode};
  if (mode !== 'off') update[app+'Last'] = mode;
  Object.assign(settings,update);
  refresh();
  try { await chrome.storage.local.set(update); }
  catch { statusLine.textContent = 'Could not save. Reopen Dusk Theme Pack to retry.'; }
}
async function init() {
  const [current] = await chrome.tabs.query({active:true,currentWindow:true});
  app = appFor(current?.url) || 'presentation';
  settings = {...defaults,...await chrome.storage.local.get(null)};
  for (const tab of tabs) tab.onclick = () => { app = tab.value; refresh(); };
  toggle.onchange = () => save(toggle.checked ? settings[app+'Last'] || defaults[app] : 'off');
  for (const choice of choices) choice.onchange = () => save(choice.value);
  refresh();
  toggle.disabled = document.querySelector('fieldset').disabled = false;
}
init();
