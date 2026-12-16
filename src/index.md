<link rel="stylesheet" href="home/home.css">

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
<div id="cta">
<a class="primary" href="install.html">Install</a>
<a href="5-minute-quick-start.html">Quick start</a>
<a href="why.html">Why hledger ?</a>
<a href="faq.html">FAQ</a>
<a href="doc.html">Docs</a>
<a href="support.html">Support</a>
</div>
<div id="banner">
<b>hledger 2 🌋☀️ is here!</b>
&nbsp; <a href="whatsnew.html">What's new</a>
&middot; <a href="upgrading.html">Upgrading</a>
&middot; <a href="sponsor.html">Sponsor</a>
<div id="numbers">
<div><b>2-3x</b>faster than hledger 1</div>
<div><b>12</b>languages</div>
<div><b>204</b><a href="CREDITS.html">contributors</a></div>
<div><b>17k</b>commits</div>
<div><b>20</b>years of development</div>
</div>
</div>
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
<script src="home/home.js"></script>
<div id="hero-end"></div>

----

**hledger** is dependable, cross-platform accounting software.
It tracks money, investments, cryptocurrencies, time, inventory, or anything countable,
using human-readable **[plain text data](https://plaintextaccounting.org)** that you control.
It handles any mix of currencies and commodities, showing them side by side or converted to the one you choose.

With hledger, the same data always gives the same results, and its behaviour is pinned down by over 3000 functional tests.
It checks your data for errors, changes your files only when explicitly asked,
and works well with version control, so every change can be reviewed and undone.

It's a single program needing nothing else, but combines well with [add-ons](scripts.md), scripts and LLMs.
You can enter data with your favorite text editor or a UI, or import it from banks and elsewhere.
hledger's UI is available in 12 languages, and your data can be in any language too,
with your local number formats and currency symbols.

hledger is Free Software ([GPLv3+](https://github.com/simonmichael/hledger/blob/main/LICENSE)) created by [Simon Michael](https://joyful.com) and [contributors](CREDITS.md),
supported and improving continuously since its first release in 2008.

<div id="endorsements">
<div class="quote"><span class="quote-text">I’m not encountering hledger bugs. It’s just one of the most solid things I’ve ever used.</span> <span class="quote-author">-- Aankhen</span></div>
<div class="quote"><span class="quote-text">I have found [hledger] to be completely free of output error throughout an entire year of bookkeeping for my small business.</span> <span class="quote-author">-- Christopher Gagnon</span></div>
<div class="quote"><span class="quote-text">I haven't noticed any bugs that affect me in years of using it.</span> <span class="quote-author">-- JuniperMesos</span></div>
</div>

### A quick example

Transactions are movements of money, recorded in a plain text file.
This simple format, invented by the Ledger project, is the key
to understanding Plain Text Accounting (and double entry bookkeeping):

<!-- keep synced: examples/home-page-example.journal in the hledger repo -->
```journal
; ~/.hledger.journal (or $LEDGER_FILE)

2026-12-01 declare starting balances
    equity
    assets:checking    $1000     ; the assets:checking account started with $1000
    assets:wallet         $0     ; the assets:wallet account started empty

2026-12-01 cash gift received
    income:gifts        $-50     ; $50 moved from the income:gifts account (- means from)
    assets:wallet        $50     ; to the assets:wallet account            (+ means to)

2026-12-02 rent paid
    assets:checking    $-800     ; from checking
    expenses:rent       $800     ; to rent

2026-12-03 Client payment received
    income:consulting            ; a missing amount is inferred ($-1500 here)
    assets:checking    $1500

2026-12-04 Grocery store
    assets:checking              ; ($-64.50 here)
    expenses:groceries   $54.50
    expenses:home care    $7
    expenses:snacks       $3

; the lots: tag makes hledger track VTI purchases as lots, each remembering its cost
commodity VTI  ; lots:

2026-12-05 buy shares
    assets:checking     $-900
    assets:brokerage    3 VTI @ $300    ; a lot of 3 shares, costing $300 each

2026-12-08 buy more shares
    assets:checking     $-640
    assets:brokerage    2 VTI @ $320    ; a second lot

2026-12-10 sell some shares             ; the oldest lots are sold first
    assets:brokerage    -4 VTI @ $340
    assets:checking     $1360
    income:gains                        ; the capital gain is calculated ($-140 here)

P 2026-12-12 VTI $350                   ; a market price

```

This file is all you need. From it, hledger generates precise reports:

```
$ hledger aregister checking
Transactions in assets:checking and subaccounts:
2026-12-01 declare starting ..  equity, as:wallet         $1000.00      $1000.00
2026-12-02 rent paid            ex:rent                   $-800.00       $200.00
2026-12-03 Client payment re..  in:consulting             $1500.00      $1700.00
2026-12-04 Grocery store        ex:groceries, ex:h..       $-64.50      $1635.50
2026-12-05 buy shares           as:brokerage              $-900.00       $735.50
2026-12-08 buy more shares      as:brokerage              $-640.00        $95.50
2026-12-10 sell some shares     as:brokerage, in:g..      $1360.00      $1455.50
```
```
$ hledger bs -V
Balance Sheet 2026-12-12, valued at period ends

                  || 2026-12-12 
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
Weekly Income Statement 2026-11-30..2026-12-13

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

### What else it can do

#### Track investments

It tracks investment lots, choosing the lots a sale takes and calculating the capital gain:

```
$ hledger print -x --lots date:2026-12-10
2026-12-10 sell some shares  ; the oldest lots are sold first
    assets:brokerage:{2026-12-05, $300.00}        -3 VTI {2026-12-05, $300.00} @ $340
    assets:brokerage:{2026-12-08, $320.00}        -1 VTI {2026-12-08, $320.00} @ $340
    assets:checking                            $1360
    income:gains                               $-140  ; the capital gain is calculated ($-140 here)
```

It shows your holdings, with their cost, value and gains:

```
$ hledger holdings -e 2026-12-13
Holdings on 2026-12-12

                  ||       Date  Age  Units  Avg cost  Unit price  Total cost  Total value  Weight   UGain  UGain%    RGain  XIRR 
==================++==============================================================================================================
 assets:brokerage || 2026-12-08   4d  1 VTI   $320.00     $350.00     $320.00      $350.00  100.0%  $30.00    9.4%  $140.00       
------------------++--------------------------------------------------------------------------------------------------------------
                  ||                  1 VTI   $320.00                 $320.00      $350.00  100.0%  $30.00    9.4%  $140.00       
```

<a name="check-your-data"></a>

#### Rely on your data

It can check that your data is correct, in many ways:

```
$ hledger check --strict
hledger: Error: /home/user/.hledger.journal:42:
42 | P 2026-12-12 VTI $350

Strict commodity checking is enabled, and
commodity "$" has not been declared.
Consider adding a commodity directive. Examples:

commodity $1000.00
commodity 1.000,00 $
```

#### Add transactions

The add command walks you through adding a transaction, suggesting defaults from similar ones:

```
$ hledger add
Adding transactions to journal file /home/user/.hledger.journal
...
Date [2026-12-15]: 
Description: groceries
Using this similar transaction for defaults:
2026-12-04 Grocery store
    assets:checking                             $-64.50  ; ($-64.50 here)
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
2026-12-15 groceries
    assets:checking                             $-85
    expenses:groceries                           $75.10
    expenses:misc                                 $9.90

Save this transaction to the journal ? [y]: 
```

#### Import from banks

With a little setup (CSV rules, and optionally scripts to download data and prices),
the import command brings in new transactions from banks and other sources, skipping the ones already imported:

```
$ hledger import --get
running: cd /home/user/finance/data && getdata
downloading bank1 transactions
running: getprices USD VTI 2026-12-01 2026-12-15 >/home/user/finance/prices/VTI.prices
wrote /home/user/finance/prices/VTI.prices (existing 0, added 1)
archiving /home/user/finance/data/archive/bank1-checking.2026-12-15.csv
archiving /home/user/finance/data/archive/bank1-savings.2026-12-15.csv
imported 4 new transactions from bank1-checking.rules, bank1-savings.rules to /home/user/finance/2026.journal
```

#### Use many formats

It reads journal, timeclock, timedot, and CSV/TSV/SSV files.
It shows reports as text, HTML, CSV/TSV, FODS spreadsheets, JSON, SQL, or SVG [charts](charts.md),
and can write data as journal, Ledger or Beancount files.

#### Find help

Everything is documented, and the docs are easy to find:

```
$ hledger help impor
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
$ hledger help examples import

  Import new transactions from one or more data files to the main journal.
  More information: <https://hledger.org/hledger.html#import>.

  Import new transactions from `bank.csv`, using `bank.csv.rules` to convert:

      hledger import path/to/bank.csv

  Show what would be imported from these two files, without doing anything:

      hledger import path/to/bank1.csv path/to/bank2.csv --dry-run
...
```

#### Use a terminal or web UI

`hledger ui` is a terminal UI, so you don't have to type commands:

<div class="shot"><a class="highslide" href="/images/home-ui.png" onclick="return hs.expand(this, { captionText:'The hledger-ui terminal interface, showing a balance sheet valued in USD.' })"><img src="images/home-ui-thumb.png" alt="The hledger-ui terminal interface, showing a balance sheet."></a></div>

`hledger web` is a web UI, so you don't have to use the terminal.
You can try a read-only instance with more complex data at **[demo.hledger.org](https://demo.hledger.org)**.

<div class="shot"><a class="highslide" href="/images/home-web.png" onclick="return hs.expand(this, { captionText:'The hledger-web web interface, showing a quarterly balance sheet valued in USD, with its chart.' })"><img src="images/home-web-thumb.png" alt="The hledger-web web interface, showing a quarterly balance sheet with a chart."></a></div>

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

<div id="quote-box">
<div id="quote" class="quote" title="The quote changes every hour; click for another.">
  <span id="quote-text" class="quote-text"></span> <span id="quote-author" class="quote-author"></span>
  <noscript><span class="quote-text">Thank you for this remarkably beautiful and useful tool.</span> <span class="quote-author">-- yse</span></noscript>
</div>
<div id="quote-caption" hidden>From hledger users &middot; click for another</div>
</div>

