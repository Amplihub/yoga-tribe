/* Preview-only version switcher. Not part of the design: don't build this in Wix. */
(function () {
  var PAGES = [
    ['festive.html', 'Festive'],
    ['wreath.html', 'Wreath']
  ];
  var KEY = 'yt-xmas-scroll';
  var here = location.pathname.split('/').pop() || 'festive.html';

  // Land on the same part of the page after switching
  try {
    var saved = sessionStorage.getItem(KEY);
    if (saved !== null) {
      sessionStorage.removeItem(KEY);
      window.addEventListener('load', function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, parseFloat(saved) * max);
      });
    }
  } catch (e) {}

  var css =
    '.yt-switch{position:fixed;left:16px;bottom:20px;z-index:60;display:flex;align-items:center;gap:4px;padding:5px;' +
    'background:rgba(7,30,36,.92);border:1px solid rgba(242,193,78,.45);border-radius:999px;box-shadow:0 12px 30px rgba(0,0,0,.35);' +
    'font:700 13px/1 "Plus Jakarta Sans",Arial,sans-serif;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    '.yt-switch span{padding:0 8px 0 10px;font-size:10px;letter-spacing:.16em;color:#A8C6CB}' +
    '.yt-switch a{padding:9px 14px;border-radius:999px;color:#FFFBF5;text-decoration:none}' +
    '.yt-switch a:hover{background:rgba(255,255,255,.1)}' +
    '.yt-switch a[aria-current="page"]{background:#F2C14E;color:#0D2B33}' +
    '.yt-switch a:focus-visible{outline:2px solid #F2C14E;outline-offset:2px}' +
    '@media (max-width:959px){.yt-switch{left:12px;bottom:92px}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.className = 'yt-switch';
  nav.setAttribute('aria-label', 'Preview versions');
  nav.innerHTML = '<span>PREVIEW</span>';
  PAGES.forEach(function (p) {
    var a = document.createElement('a');
    a.href = p[0];
    a.textContent = p[1];
    if (p[0] === here) a.setAttribute('aria-current', 'page');
    a.addEventListener('click', function () {
      try {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        sessionStorage.setItem(KEY, String(max > 0 ? window.scrollY / max : 0));
      } catch (e) {}
    });
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
})();
