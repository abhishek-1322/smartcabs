// Colour theme preview switch.
// ?theme=deep turns on the "deep" preview (src/styles/theme-deep.css) and remembers it while browsing;
// ?theme=default switches back. Runs before React renders, so there is no flash of the other theme.
const KEY = 'sc-theme-preview';

try {
  const asked = new URLSearchParams(window.location.search).get('theme');
  if (asked === 'deep') localStorage.setItem(KEY, 'deep');
  else if (asked === 'default') localStorage.removeItem(KEY);
  if (localStorage.getItem(KEY) === 'deep') document.documentElement.dataset.theme = 'deep';
} catch {
  // localStorage unavailable (private mode, blocked storage): still honour the URL for this page.
  if (new URLSearchParams(window.location.search).get('theme') === 'deep') document.documentElement.dataset.theme = 'deep';
}
