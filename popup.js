// QuickTab - Popup Settings

const showNonInjectableCheckbox = document.getElementById('showNonInjectable');
const stickyModeCheckbox = document.getElementById('stickyMode');
const tabCountOptions = document.querySelectorAll('input[name="tabCount"]');

// Load saved settings
chrome.storage.local.get(['showNonInjectableTabs', 'stickyMode', 'tabCount'], (result) => {
  showNonInjectableCheckbox.checked = result.showNonInjectableTabs || false;
  stickyModeCheckbox.checked = result.stickyMode || false;
  const savedTabCount = [...tabCountOptions].find((option) => Number(option.value) === result.tabCount);
  if (savedTabCount) savedTabCount.checked = true;
});

// Show the panel shortcut's main key (e.g. Alt+W → W) in the sticky mode hint
chrome.commands.getAll((commands) => {
  const shortcut = commands.find((c) => c.name === 'toggle-panel')?.shortcut || '';
  const key = shortcut.replace(/[⌘⌥⇧⌃]/g, '+').split('+').map((part) => part.trim()).filter(Boolean).pop();
  if (!key) return;
  for (const kbd of document.querySelectorAll('.quicktab-shortcut-key')) kbd.textContent = key;
});

// Save on change
showNonInjectableCheckbox.addEventListener('change', () => {
  chrome.storage.local.set({ showNonInjectableTabs: showNonInjectableCheckbox.checked });
});

stickyModeCheckbox.addEventListener('change', () => {
  chrome.storage.local.set({ stickyMode: stickyModeCheckbox.checked });
});

for (const option of tabCountOptions) {
  option.addEventListener('change', () => {
    chrome.storage.local.set({ tabCount: Number(option.value) });
  });
}
