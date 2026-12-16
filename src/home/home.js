// Scripts for the home page (index.md), loaded after the elements they use.

// Calmly cycle the tagline: English, then one other language, then English again, and so on.
// Not with reduced motion; without JS, only English shows.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spans = Array.from(document.querySelectorAll('#tagline > span'));
  if (!spans.length) return;
  const english = spans[0], others = spans.slice(1);
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }
  const englishMs = 10000, otherMs = 10000, fadeMs = 1500;
  let current = english, next = 0;
  function show(span, ms) {
    current.classList.remove('shown');
    setTimeout(() => {
      span.classList.add('shown');
      current = span;
      setTimeout(advance, ms);
    }, fadeMs);
  }
  function advance() {
    english.parentElement.classList.add('cycling');
    if (current !== english) show(english, englishMs);
    else { show(others[next], otherMs); next = (next + 1) % others.length; }
  }
  setTimeout(advance, englishMs);
})();

// Count the banner's numbers up from 0 once, unless reduced motion is preferred.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = Array.from(document.querySelectorAll('#numbers b'));
  const finals = els.map(b => b.textContent);
  els.forEach(b => { b.parentElement.style.minWidth = b.parentElement.offsetWidth + 'px'; });
  const duration = 1200, start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / duration), eased = 1 - Math.pow(1 - t, 3);
    els.forEach((b, i) => { b.textContent = finals[i].replace(/\d+/g, n => Math.round(n * eased)); });
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();

// The tour: an asciinema cast (made by `just tour` in the hledger repo), played in an overlay.
// The player's files are loaded on first use. Escape or a click outside the player closes it.
let tourPlayer;
function showTour() {
  const overlay = document.getElementById('tour-overlay');
  function play() {
    tourPlayer = AsciinemaPlayer.create('/demos/tour.cast', document.getElementById('tour-player'),
      { autoPlay: true, fit: 'width', theme: 'asciinema', poster: 'npt:0:1' });
    overlay.hidden = false;
    const el = document.querySelector('#tour-player .ap-wrapper');
    if (el) el.focus();  // so the player gets keys like space (pause) and arrows (seek)
  }
  if (window.AsciinemaPlayer) play();
  else {
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = '/asciinema/asciinema-player.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = '/asciinema/asciinema-player.min.js'; js.onload = play;
    document.head.appendChild(js);
  }
  return false;
}
function hideTour() {
  if (tourPlayer) { tourPlayer.dispose(); tourPlayer = null; }
  document.getElementById('tour-overlay').hidden = true;
}
document.getElementById('tour-overlay').addEventListener('click', function (e) {
  if (!document.getElementById('tour-player').contains(e.target)) hideTour();
});
// While the tour is shown, Escape closes it, and keys aimed outside the player do nothing.
// (Keys aimed at the player are left to it; js/keys.js and theme/book.js ignore those.)
window.addEventListener('keydown', function (e) {
  if (document.getElementById('tour-overlay').hidden) return;
  if (e.key === 'Escape') hideTour();
  else if (document.getElementById('tour-player').contains(e.target)) return;
  e.preventDefault();
  e.stopPropagation();
}, true);

// While a screenshot from the strip is expanded: right/down arrow shows the next one, left/up the previous one, Escape closes it.
// (Our highslide build has no keyboard support of its own.) This listens before mdbook's arrow-key page navigation, and stops it.
window.addEventListener('keydown', function (e) {
  const exp = window.hs && hs.getExpander();
  if (!exp) return;
  const anchors = Array.from(document.querySelectorAll('#screenshots a'));
  const i = anchors.indexOf(exp.a);
  if (i < 0) return;
  const step = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key];
  if (step || e.key === 'Escape') exp.close();  // (expanding another would leave this one open beneath it)
  if (step) anchors[(i + step + anchors.length) % anchors.length].onclick();
  else return;
  e.preventDefault();
  e.stopPropagation();
}, true);
