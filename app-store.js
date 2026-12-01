// The ONE switch for the App Store button on every page.
// Teleprompter 1.0 is live on the App Store (1 Dec 2026).
const APP_STORE_LIVE = true;
const APP_STORE_URL = 'https://apps.apple.com/app/id6831030152';
if (APP_STORE_LIVE) {
  document.querySelectorAll('[data-appstore]').forEach(function (el) {
    var a = document.createElement('a');
    a.className = el.className.replace('is-soon', '').trim();
    a.href = APP_STORE_URL;
    a.textContent = 'Download on the App Store';
    el.replaceWith(a);
  });
}
