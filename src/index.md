<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito">
<style>
.content h1 {
  font-family: Gabarito;
  font-size: 6em;
  font-weight: normal;
  white-space:normal;
  text-align:center;
  margin: 0.5em 0 0;
  display:block;
}
.responsive-image {
  width: 25%;
  margin: 1em 1em;
  float: right;
}
/* The coins take their space on the right, but text doesn't wrap around them (their float shape is empty),
   so the title, tagline, banner, screenshots and quote all centre in the content area, overlapping the coins if need be. */
#coins { shape-outside: inset(50%); }
#heading, #banner, #screenshots, #quote { position:relative; }  /* (positioned, so drawn in front of the coins) */
@media (max-width: 500px) {
  .content h1 { font-size:20vw; }
  .responsive-image {
      float: none;
      display: block;
      width: 50%;
      margin: 1em auto;
  }
}
#heading { text-align:center; }
#tagline {
  font-size:xx-large;
  text-align:center;
  margin:0 0 0.5em;
  display:inline-grid;  /* (inline, so like text it centres in the content area, not beside the coins) */
}
#tagline > span {
  grid-area:1 / 1;
  align-self:center;
  opacity:0;
  user-select:none;
}
#tagline.cycling > span { transition:opacity 1.5s ease-in-out; }
#tagline > span.shown { opacity:1; user-select:auto; }
.quote {
  padding: 0 10%;
  text-align:center;
  font-style:italic;
  font-size:90%;
  cursor:pointer;
  transition: opacity 0.5s ease;
}
.quote-author { white-space:nowrap; }
.quote em { font-style:normal; }
.quote ul { display:table; margin:0.3em auto; padding-left:1.2em; text-align:left; }
code::first-line {
  font-weight:bold;
}
table h2 { margin-top: 0.5em; }
#banner {
  --gold: #b8860b;
  --gold-light: #f2c94c;
  --warm-bg: #fff7e0;
  text-align:center;
  font-size:larger;
  margin:0 auto 1em;
  padding:0.4em 1em;
  max-width:36em;
  border:4px solid transparent;
  border-radius:12px;
  background:
    linear-gradient(var(--warm-bg), var(--warm-bg)) padding-box,
    linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-light), var(--gold)) border-box;
}
.coal #banner, .navy #banner, .ayu #banner { --gold: #f2c94c; --gold-light: #8a6508; --warm-bg: #2e2614; }
#numbers {
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:0.3em 1.5em;
  margin-top:0.5em;
  font-size:smaller;
}
#numbers div { line-height:1.2; }
#numbers b {
  display:block;
  font-family:Gabarito, sans-serif;
  font-weight:normal;
  font-size:xx-large;
  font-variant-numeric:tabular-nums;
  color:var(--gold);
}
#numbers a { color:inherit; }
</style>

<img id="coins" class="responsive-image" src="images/coins2-248.png" alt="hledger logo" />
<div id="heading">

# hledger

<div id="tagline" style="margin-bottom:1em;">
<span lang="en" class="shown">Robust, friendly, fast,<br>plain text accounting.</span>
<span lang="de" aria-hidden="true">Robuste, freundliche, schnelle<br>Plain-Text-Buchhaltung.</span>
<span lang="es" aria-hidden="true">Contabilidad en texto plano<br>robusta, amigable y rápida.</span>
<span lang="fr" aria-hidden="true">Comptabilité en texte brut<br>robuste, conviviale et rapide.</span>
<span lang="ga" aria-hidden="true">Cuntasaíocht ghnáththéacs<br>láidir, cairdiúil agus tapa.</span>
<span lang="haw" aria-hidden="true">Paʻa, ʻoluʻolu, wikiwiki,<br>moʻokālā kikokikona maʻalahi.</span>
<span lang="it" aria-hidden="true">Contabilità in testo semplice<br>robusta, amichevole e veloce.</span>
<span lang="ja" aria-hidden="true">堅牢で、親しみやすく、高速な<br>プレーンテキスト会計。</span>
<span lang="pt-BR" aria-hidden="true">Contabilidade em texto puro<br>robusta, amigável e rápida.</span>
<span lang="ru" aria-hidden="true">Надёжный, удобный, быстрый<br>учёт в простом тексте.</span>
<span lang="uk" aria-hidden="true">Надійний, зручний, швидкий<br>облік у простому тексті.</span>
<span lang="zh-Hans" aria-hidden="true">稳健、友好、快速的<br>纯文本记账。</span>
</div>
</div>
<script>
// Calmly cycle the tagline: English, then one other language, then English again, and so on.
// Not with reduced motion; without JS, only English shows.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spans = Array.from(document.querySelectorAll('#tagline > span'));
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
</script>
<div id="banner">
<b>hledger 2 🌋☀️ is here!</b>
&nbsp; <a href="whatsnew.html">What's new</a>
&middot; <a href="install.html">Install</a>
&middot; <a href="upgrading.html">Upgrading</a>
<div id="numbers">
<div><b>2-3x</b>faster than hledger 1</div>
<div><b>12</b>languages</div>
<div><b>204</b><a href="CREDITS.html">contributors</a></div>
<div><b>17k</b>commits</div>
<div><b>20</b>years of development</div>
</div>
</div>
<script>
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
</script>
<style>
/* The screenshot strip: same-sized thumbnails, each showing the top left of its image.
   A plain block, not flex, so that like #banner it centres in the column and not beside the floated coins. */
#screenshots { max-width:740px; margin:1rem auto 1.5rem; text-align:center; font-size:0; }
#screenshots a { position:relative; display:inline-block; }
#screenshots .tour-play { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:38px; height:38px; line-height:38px;
  border-radius:50%; background:#000a; color:#fff; font-size:18px; text-indent:3px; pointer-events:none; }
#tour-overlay { position:fixed; inset:0; z-index:1000; background:#000c; display:flex; align-items:center; justify-content:center; }
#tour-overlay[hidden] { display:none; }
#tour-player { width:min(96vw, 1200px); }
#screenshots img { width:114px; height:76px; margin:4px; vertical-align:top; object-fit:cover; object-position:left top; border-radius:4px; box-shadow:0 1px 4px #0004; }
</style>
<div id="screenshots">
<a  href="/demos/tour.cast" id="tour-tile" title="Play a short tour of hledger in the terminal" onclick="return showTour()"
><img src="images/tour-poster.svg" alt="A short tour of hledger in the terminal (play it)."><span class="tour-play" aria-hidden="true">▶</span></a>
<a  href="/images/home-cli.png"      class="highslide" onclick="return hs.expand(this, { captionText:'The command line interface, showing the holdings report: cost basis, value and gains of investments, tracked as lots.' })"
><img src="images/home-cli-thumb.png"      alt="The hledger command line interface, showing the holdings report."></a>
<a  href="/images/charts/is.svg"     class="highslide" onclick="return hs.expand(this, { captionText:'Built-in charts, in the terminal, as SVG files, or in hledger-web. Here, a quarterly income statement.' })"
><img src="images/charts/is.svg"     alt="A built-in chart of a quarterly income statement."></a>
<a  href="/images/home-ui.png"       class="highslide" onclick="return hs.expand(this, { captionText:'The hledger-ui terminal interface, showing a balance sheet valued in USD.' })"
><img src="images/home-ui-thumb.png"       alt="The hledger-ui terminal interface, showing a balance sheet."></a>
<a  href="/images/home-web.png"      class="highslide" onclick="return hs.expand(this, { captionText:'The hledger-web web interface, showing a quarterly balance sheet valued in USD, with its chart.' })"
><img src="images/home-web-thumb.png"      alt="The hledger-web web interface, showing a quarterly balance sheet with a chart."></a>
<a  href="/images/home-web-dark.png" class="highslide" onclick="return hs.expand(this, { captionText:'hledger-web in dark mode, showing the holdings page, with gains and losses charted.' })"
><img src="images/home-web-dark-thumb.png" alt="hledger-web in dark mode, showing the holdings page."></a>
</div>
<div id="tour-overlay" hidden><div id="tour-player"></div></div>
<script>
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
</script>
<script>
// While a screenshot is expanded: right/down arrow shows the next one, left/up the previous one, Escape closes it.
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
</script>
<div id="quote" class="quote" title="The quote updates on the hour (or, click for another).">
  <span id="quote-text"></span> <span id="quote-author" class="quote-author"></span>
</div>

<br>
<br>
<div style="clear:both"></div>

----

**hledger** is friendly, fast, dependable, cross platform accounting software.
It tracks money, investments, cryptocurrencies, time - or anything else countable -
using human-readable **[plain text data](https://plaintextaccounting.org)** that you control.
It works well for both simple and complex finances. 

You can download one binary and use hledger with nothing else needed;
or combine it with other tools, like version control, scripts, and LLMs.
You can enter data with your favorite text editor, or use a UI,
or import data from banks and other places.

hledger is Free Software created by [Simon Michael](https://joyful.com) and [contributors](CREDITS.md),
supported and improving continuously since its first release in 2007.
You can read more about it at **[Why hledger ?](why.md)** and **[FAQ](faq.md)**.

### A quick example

Transactions are movements of money, recorded in a plain text file.
This simple format, invented by the Ledger project, is the key
to understanding Plain Text Accounting (and double entry bookkeeping):

<!-- keep synced: home-page-example.journal -->
```journal
; ~/.hledger.journal (or $LEDGER_FILE)

2025-12-01 declare starting balances
    equity
    assets:checking    $1000     ; the assets:checking account started with $1000
    assets:wallet         $0     ; the assets:wallet account started empty

2025-12-01 cash gift received
    income:gifts        $-50     ; $50 moved from the income:gifts account (- means from)
    assets:wallet        $50     ; to the assets:wallet account            (+ means to)

2025-12-02 rent paid
    assets:checking    $-800     ; from checking
    expenses:rent       $800     ; to rent

2025-12-03 Client payment received
    income:consulting            ; a missing amount is inferred ($-1500 here)
    assets:checking    $1500

2025-12-04 Grocery store
    assets:checking              ; ($-64.50 here)
    expenses:groceries   $54.50
    expenses:home care    $7
    expenses:snacks       $3

; VTI shares are tracked as lots, each remembering its cost
commodity VTI  ; lots:

2025-12-05 buy shares
    assets:checking     $-900
    assets:brokerage    3 VTI @ $300    ; a lot of 3 shares, costing $300 each

2025-12-08 buy more shares
    assets:checking     $-640
    assets:brokerage    2 VTI @ $320    ; a second lot

2025-12-10 sell some shares             ; the oldest lots are sold first
    assets:brokerage    -4 VTI @ $340
    assets:checking     $1360
    income:gains                        ; the capital gain is calculated ($-140 here)

P 2025-12-12 VTI $350                   ; a market price

```

This file is all you need. From it, hledger generates precise reports:

```
$ hledger aregister checking
Transactions in assets:checking and subaccounts:
2025-12-01 declare starting ..  equity, as:wallet         $1000.00      $1000.00
2025-12-02 rent paid            ex:rent                   $-800.00       $200.00
2025-12-03 Client payment re..  in:consulting             $1500.00      $1700.00
2025-12-04 Grocery store        ex:groceries, ex:h..       $-64.50      $1635.50
2025-12-05 buy shares           as:brokerage              $-900.00       $735.50
2025-12-08 buy more shares      as:brokerage              $-640.00        $95.50
2025-12-10 sell some shares     as:brokerage, in:g..      $1360.00      $1455.50
```
```
$ hledger bs -V
Balance Sheet 2025-12-12, valued at period ends

                  || 2025-12-12 
==================++============
 Assets           ||            
------------------++------------
 assets:brokerage ||    $350.00 
 assets:checking  ||   $1455.50 
 assets:wallet    ||     $50.00 
------------------++------------
                  ||   $1855.50 
==================++============
 Liabilities      ||            
------------------++------------
------------------++------------
                  ||          0 
==================++============
 Net:             ||   $1855.50 
```
```
$ hledger is --pretty --tree --weekly --row-total --average --sort-amount
Weekly Income Statement 2025-12-01..2025-12-14

┌──────────────╥──────────┬─────────┬──────────┬─────────┐
│              ║      W49 │     W50 │    Total │ Average │
╞══════════════╬══════════╪═════════╪══════════╪═════════╡
│ Revenues     ║          │         │          │         │
├──────────────╫──────────┼─────────┼──────────┼─────────┤
│ income       ║ $1550.00 │ $140.00 │ $1690.00 │ $845.00 │
│   consulting ║ $1500.00 │       0 │ $1500.00 │ $750.00 │
│   gains      ║        0 │ $140.00 │  $140.00 │  $70.00 │
│   gifts      ║   $50.00 │       0 │   $50.00 │  $25.00 │
├──────────────╫──────────┼─────────┼──────────┼─────────┤
│              ║ $1550.00 │ $140.00 │ $1690.00 │ $845.00 │
╞══════════════╬══════════╪═════════╪══════════╪═════════╡
│ Expenses     ║          │         │          │         │
├──────────────╫──────────┼─────────┼──────────┼─────────┤
│ expenses     ║  $864.50 │       0 │  $864.50 │ $432.25 │
│   rent       ║  $800.00 │       0 │  $800.00 │ $400.00 │
│   groceries  ║   $54.50 │       0 │   $54.50 │  $27.25 │
│   home care  ║    $7.00 │       0 │    $7.00 │   $3.50 │
│   snacks     ║    $3.00 │       0 │    $3.00 │   $1.50 │
├──────────────╫──────────┼─────────┼──────────┼─────────┤
│              ║  $864.50 │       0 │  $864.50 │ $432.25 │
╞══════════════╬══════════╪═════════╪══════════╪═════════╡
│ Net:         ║  $685.50 │ $140.00 │  $825.50 │ $412.75 │
└──────────────╨──────────┴─────────┴──────────┴─────────┘
```
in multiple formats:
```
$ hledger help | grep -A1 Formats   # hledger 2
Formats, input:   csv journal rules ssv timeclock timedot tsv
         output:  beancount csv fods journal json html ledger sql svg tsv txt
```
```
$ hledger is -tWTAS -o foo.html
```
<h3 class="report-title">Weekly Income Statement 2025-12-01..2025-12-14</h3><table><tr><th></th><th>W49</th><th>W50</th><th>Total</th><th>Average</th></tr><tr><td colspan="5" class="account"><b>Revenues</b></td></tr><tr><td class="account indent-0 depth-1">income</td><td align="right" class="amount"><span class="amount">$1550.00</span></td><td align="right" class="amount"><span class="amount">$140.00</span></td><td align="right" class="amount rowtotal"><span class="amount">$1690.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$845.00</span></td></tr><tr><td class="account indent-1 depth-2">  consulting</td><td align="right" class="amount"><span class="amount">$1500.00</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$1500.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$750.00</span></td></tr><tr><td class="account indent-1 depth-2">  gains</td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount"><span class="amount">$140.00</span></td><td align="right" class="amount rowtotal"><span class="amount">$140.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$70.00</span></td></tr><tr><td class="account indent-1 depth-2">  gifts</td><td align="right" class="amount"><span class="amount">$50.00</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$50.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$25.00</span></td></tr><tr><td class="account border-top-double"><b>Total:</b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$1550.00</span></b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$140.00</span></b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$1690.00</span></b></td><td align="right" class="amount colaverage border-top-double"><b><span class="amount">$845.00</span></b></td></tr><tr><td colspan="5"> </td></tr><tr><td colspan="5" class="account"><b>Expenses</b></td></tr><tr><td class="account indent-0 depth-1">expenses</td><td align="right" class="amount"><span class="amount">$864.50</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$864.50</span></td><td align="right" class="amount rowaverage"><span class="amount">$432.25</span></td></tr><tr><td class="account indent-1 depth-2">  rent</td><td align="right" class="amount"><span class="amount">$800.00</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$800.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$400.00</span></td></tr><tr><td class="account indent-1 depth-2">  groceries</td><td align="right" class="amount"><span class="amount">$54.50</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$54.50</span></td><td align="right" class="amount rowaverage"><span class="amount">$27.25</span></td></tr><tr><td class="account indent-1 depth-2">  home care</td><td align="right" class="amount"><span class="amount">$7.00</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$7.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$3.50</span></td></tr><tr><td class="account indent-1 depth-2">  snacks</td><td align="right" class="amount"><span class="amount">$3.00</span></td><td align="right" class="amount"><span class="amount">0</span></td><td align="right" class="amount rowtotal"><span class="amount">$3.00</span></td><td align="right" class="amount rowaverage"><span class="amount">$1.50</span></td></tr><tr><td class="account border-top-double"><b>Total:</b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$864.50</span></b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">0</span></b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$864.50</span></b></td><td align="right" class="amount colaverage border-top-double"><b><span class="amount">$432.25</span></b></td></tr><tr><td colspan="5"> </td></tr><tr><td class="account border-top-double"><b>Net:</b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$685.50</span></b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$140.00</span></b></td><td align="right" class="amount coltotal border-top-double"><b><span class="amount">$825.50</span></b></td><td align="right" class="amount colaverage border-top-double"><b><span class="amount">$412.75</span></b></td></tr></table>

It tracks investment lots, choosing the lots a sale takes and calculating the capital gain:

```
$ hledger print -x --lots date:2025-12-10
2025-12-10 sell some shares  ; the oldest lots are sold first
    assets:brokerage:{2025-12-05, $300.00}        -3 VTI {2025-12-05, $300.00} @ $340
    assets:brokerage:{2025-12-08, $320.00}        -1 VTI {2025-12-08, $320.00} @ $340
    assets:checking                            $1360
    income:gains                               $-140  ; the capital gain is calculated ($-140 here)
```

It shows your holdings, with their cost, value and gains:

```
$ hledger holdings -e 2025-12-13
Holdings on 2025-12-12

                  ||       Date  Age  Units  Avg cost  Unit price  Total cost  Total value  Weight   UGain  UGain%    RGain  XIRR
==================++==============================================================================================================
 assets:brokerage || 2025-12-08   4d  1 VTI   $320.00     $350.00     $320.00      $350.00  100.0%  $30.00    9.4%  $140.00
------------------++--------------------------------------------------------------------------------------------------------------
                  ||                  1 VTI   $320.00                 $320.00      $350.00  100.0%  $30.00    9.4%  $140.00
```

It can check that your data is correct, in many ways:

```
$ hledger check --strict
hledger: Error: /Users/simon/.hledger.journal:42:
42 | P 2025-12-12 VTI $350
   |                  ^^^^

Strict commodity checking is enabled, and
commodity "$" has not been declared.
Consider adding a commodity directive. Examples:

commodity $1000.00
commodity 1.000,00 $
```

The add command walks you through adding a transaction:

```
$ hledger add
Adding transactions to journal file /Users/simon/.hledger.journal
...
Date [2025-12-13]: 
Description: groceries
Using this similar transaction for defaults:
2025-12-02 Grocery store
    assets:checking                             $-64.50  ; a missing amount is inferred ($-64.50 here)
    expenses:groceries                           $54.50
    expenses:home care                            $7
    expenses:snacks                               $3

Account 1 [assets:checking]: 
Amount  1 [$-64.50]: $-85
Account 2 [expenses:groceries]: 
Amount  2 [$85]: $75.10
Account 3 [expenses:home care]: expenses:misc
Amount  3 [$9.90]: 
Account 4 (or . to finish this transaction) [expenses:snacks]: .
2025-12-13 groceries
    assets:checking                             $-85
    expenses:groceries                           $75.10
    expenses:misc                                 $9.90

Save this transaction to the journal ? [y]: 
```

The get and import commands, with a little configuration, simplify importing from financial institutions.

```
$ hledger import --get   # hledger 2
no /Users/simon/data/getdata script, skipping data fetch
no /Users/simon/prices/getprices script, skipping prices fetch
hledger: Error: please specify one or more data files to import from,
or add .rules files in a rules/ directory next to the journal.
```
```
$ hledger import --get   # hledger 2
cd /Users/simon/finance/2026/data && getdata
getprices USD EUR 2026-01-01 2026-08-09 >/Users/simon/finance/2026/prices/EUR.prices
..
getprices USD VCEB 2026-01-01 2026-08-09 >/Users/simon/finance/2026/prices/VCEB.prices
...
running: simplefincsv ../data/simplefin.json 'chase bank'
running: paypalcsv ../data/paypal.json
archiving /Users/simon/finance/2026/data/archive/paypal.2026-08-09.csv
running: simplefincsv ../data/simplefin.json 'wells fargo.*business checking'
archiving /Users/simon/finance/2026/data/archive/wf-bchecking.2026-08-09.csv
running: simplefincsv ../data/simplefin.json 'wells fargo.*everyday checking'
archiving /Users/simon/finance/2026/data/archive/wf-pchecking.2026-08-09.csv
imported 8 new transactions from boi-ichecking.rules, chase.rules, paypal.rules, vanguard.rules, wf-bchecking.rules, wf-pchecking.rules to /Users/simon/finance/2026/2026.journal
```

Everything is documented, and the docs are easy to find.<!-- , and the help command is a quick way to view docs. -->

```
$ hledger help impor   # hledger 2
"impor" matches several manual sections, try a more specific topic:
  import
  Default import sources
  Import dry run
  First import
  Importing balance assignments
  Import and commodity styles
  Import archiving
  Import special cases
  Import configurations to avoid
  Deduplicating, importing
```
```
$ hledger help examples import   # hledger 2

  Import new transactions from one or more data files to the main journal.
  More information: <https://hledger.org/hledger.html#import>.

  Import new transactions from `bank.csv`, using `bank.csv.rules` to convert:

      hledger import path/to/bank.csv

  Show what would be imported from these two files, without doing anything:

      hledger import path/to/bank1.csv path/to/bank2.csv --dry-run
...
```

hledger ui is a terminal UI, so you don't have to type commands:

```
$ hledger ui --help
hledger-ui [OPTIONS] [--cash|--bs|--is|--all|--register=ACCT] [QUERY]
  browse accounts, postings and entries in a full-window TUI
...
```

hledger web is a web UI, so you don't have to use the terminal. \
You can see a read-only instance with more complex data here:
**[demo.hledger.org](https://demo.hledger.org)**.

```
$ hledger web
...
Serving web UI and json API at IP address 127.0.0.1 (local access), port 5000
with base url http://127.0.0.1:5000
This server will exit after 2m with no browser windows open (or press ctrl-c)
Opening web browser...
```

### Get started

Try it for yourself:

- **[Install](install.md)** - quickly get hledger installed. Here are [release notes](relnotes.md).
- **[Docs](doc.md)** - many learning resources. **[hledger by example](hbe.md)** is another good place to start.
- **[Support](support.md)** - ask questions or share feedback.

### Get involved

Would you like to help ?

- **[Star us on Github](https://github.com/hledgerorg/hledger/tree/main)**
  to help make us a [notable Haskell app](https://joyful.com/Haskell#What%20are%20some%20Haskell%20apps%20?).
- **[Sponsor hledger](sponsor.md)** to help sustain this work. Here's more about [Finance](FINANCE.md).
- **[Contributor Quick Start](CONTRIBUTING.md)** and **[Developer docs](dev.md)**.
- **[CREDITS](CREDITS.md)** shows many of the people who have contributed code over the years.

### Site tips

- Use the three-lines button at top left, or the **s** key, to toggle the navigation sidebar.
- Press **h** or **?** to see keyboard shortcuts:
  **s** sidebar, **f** find, **left** or **right** to navigate, etc.
- Configure browser bookmark keywords for fast lookups:
  - h PAGE   -> `https://hledger.org/PAGE.html`
  - hm TOPIC -> `https://hledger.org/hledger.html#TOPIC`
  - hs TOPIC -> `https://hledger.org/?search=TOPIC`
  - hi NUM   -> `https://github.com/hledgerorg/hledger/issues/NUM`
  - hinew    -> `https://github.com/hledgerorg/hledger/issues/new`
