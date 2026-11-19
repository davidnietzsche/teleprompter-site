// The ONE switch for the App Store button on every page.
// Teleprompter is in App Review: keep false until it is live, then set true (the URL is the real App Store ID).
const APP_STORE_LIVE = false;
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
