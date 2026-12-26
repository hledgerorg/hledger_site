# What's new in hledger 2

hledger 2.0 is hledger's biggest-ever update, released on 2026-12-01 after six preview releases during 2026.
This release was developed with careful, measured AI assistance (why ? please see [hledger 2 and AI](#hledger-2-and-ai) below).

Most hledger 1 users can switch to hledger 2 with no changes (see [Upgrading to hledger 2](upgrading.md)).
Here are the highlights; for the full list of changes, see the [release notes](relnotes.md).

## Running hledger

- **Speed**: hledger 2 is [2-3x faster](PERFORMANCE.md) than hledger 1, and uses up to a third less memory.
- **Robust repl and run**: [repl](/2.0/hledger.html#repl) (fast interactive reports) and
  [run](/2.0/hledger.html#run) (fast scripted reports from a file or the command line) are much more usable.
  For example, both handle errors gracefully, and repl reloads changed files automatically.
- **Better help**: the built-in [help](/2.0/hledger.html#help) is reorganised and more complete.
- **Quick setup**: the [setup](/2.0/hledger.html#setup) command detects more problems, and
  the new [init](/2.0/hledger.html#init) command creates journal files to get you started.
- **Clearer errors**: more error messages show a position and an excerpt, in the standard layout which editor add-ons recognise.
  The Emacs add-ons [flycheck-hledger](https://github.com/DamienCassou/flycheck-hledger)
  and [flymake-hledger](https://github.com/DamienCassou/flymake-hledger) are updated for hledger 2.

## Charts

Most reports can now be shown as [charts](charts.md), with `--chart`. Charting is built in, with nothing else to install.

- **Viewable everywhere**: the same charts can be viewed in the terminal, as SVG, in HTML reports, and in hledger-web.
- **Charts follow the report**: they adapt to your options and data, showing subperiods, stacked bars,
  totals and averages, with accounts coloured by type.
- **Layout options**: `--chart=grouped` puts bars side by side; `net` shows the net totals;
  a fixed scale makes separate charts comparable.
- **Holdings and activity charts**: `holdings` charts each holding's value and gain or loss (or their history, by period),
  and `activity` charts transactions per week.

<div>
<a href="/images/charts/is.svg" class="highslide" onclick="return hs.expand(this, { captionText:'A quarterly income statement, charted with --chart.' })"
><img src="images/charts/is.svg" alt="A built-in chart of a quarterly income statement." style="width:420px; max-width:100%; margin:4px; vertical-align:top; border-radius:4px; box-shadow:0 1px 4px #0004;"></a>
</div>

## Reporting

- **Simpler viewing**: [`--view`](/2.0/hledger.html#output-destination) opens a report or chart in an appropriate viewer,
  eg a browser or spreadsheet.
- **Find anywhere**: [`::TEXT`](/2.0/hledger.html#find-query) is an easy way to match on any field.
- **Filter by totals**: [`change:` and `balance:`](/2.0/hledger.html#balance-and-change-queries) select report rows by their change or balance,
  eg `hledger bal expenses change:'>100'`.
- **Transactions overview**: the new [transactions](/2.0/hledger.html#transactions) (tx) command prints transactions as one line each.

## Custom commands

- **Command aliases**: you can define your own [command aliases](/2.0/hledger.html#command-aliases) and scripts in the config file -
  a convenient, portable way to save your favourite hledger commands and reports.

## Translations

- **Twelve languages**: the UIs and reports can now be viewed in Brazilian Portuguese, Chinese, English, French,
  German, Hawaiian, Irish, Italian, Japanese, Russian, Spanish and Ukrainian (see [Languages](/2.0/hledger.html#languages)).
  Reviews and new languages are [welcome](TRANSLATING.md).

## Getting data in

- **Simpler importing**: the new [get](/2.0/hledger.html#get) command fetches new transactions and market prices,
  and with a conventional `data/`, `rules/`, `prices/` layout, `hledger import` needs no arguments
  (see [Finding the data](/2.0/hledger.html#finding-the-data)).
- **More powerful CSV rules**: [merge](/2.0/hledger.html#merge) combines several CSV records into one transaction,
  [functions](/2.0/hledger.html#functions) transform field values,
  [`ifs`](/2.0/hledger.html#ifs) tables are easier to write, and amounts can be expressions.
  CSV or rules files can be included in a journal.
- **Easier CSV rules troubleshooting**: errors show the CSV record, hledger field values, and the rules that set them;
  [`--debug=2`](/2.0/hledger.html#debug-output) shows which if rules matched each record.
- **Safer writes**: `add`, `import`, and hledger-web's add, edit and upload
  refuse to save a change that would make the journal unreadable.

## Investments

Lot and capital gains tracking is hledger 2's biggest and most advanced new feature.
It lets you calculate and understand the capital gains or losses you may need to report to tax authorities,
accurately and privately, without sharing sensitive financial details with third parties.

The design owes much to the lot tracking of John Wiegley's Ledger and Martin Blais's Beancount.
It combines and extends their ideas, aiming to be more complete and robust,
and to allow entries to be written naturally with fewer explicit annotations. <!-- (Related: [PTA lot tracking tests](https://joyful.com/PTA+lot+tracking+tests).) -->
It provides

1. **Lot tracking and validation**: hledger can track each purchase's cost basis, infer and validate lot movements,
  including transfers between accounts and short positions, and calculate or check gains/losses when you sell.
  See [Start tracking lots](start-tracking-lots.md) for an introduction,
  and [Lots and capital gains](/2.0/hledger.html#lots-and-capital-gains) for the details.

2. **Multiple cost basis methods**: [SPECID, FIFO, LIFO, HIFO, AVERAGE](/2.0/hledger.html#cost-basis-methods),
  configurable per commodity, per account or across all accounts, and per time period.
  hledger can accurately track the UK's averaged cost basis pools,
  or the US's 2025 switch from all-accounts to per-account cost basis for cryptocurrency (see IRS Rev. Proc. 2024-28.
  As far as I know, hledger is the first and currently only tool that can do these things privately and offline.
  Let me know if you find others.)

3. **Holdings**: the new [holdings](/2.0/hledger.html#holdings) report shows your investments' performance.
<div>
<a href="/images/home-cli.png" class="highslide" onclick="return hs.expand(this, { captionText:'The holdings report: cost basis, value and gains of investments, tracked as lots.' })"
><img src="images/home-cli.png" alt="The holdings report, showing investments' cost basis, value, and gains or losses in green or red." style="width:100%; margin:4px 0; vertical-align:top; border-radius:4px; box-shadow:0 1px 4px #0004;"></a>
</div>


## Exporting

- **Tidier, lossless print**: `print` aligns amounts at their decimal marks ([`--layout`](/2.0/hledger.html#print-layout) adjusts this),
  and [`print --export`](/2.0/hledger.html#print-export-mode) reproduces the whole journal, with its directives and comments,
  so you can reformat or bulk-rewrite a journal (included files are inlined).
- **Ledger and Beancount**: the new [ledger](/2.0/hledger.html#ledger-output) output format uses Ledger's lot syntax,
  and [beancount](/2.0/hledger.html#beancount-output) output is much improved, generating the directives Beancount needs.

## Journal format

- **Assert rules**: [assert](/2.0/hledger.html#assert-directive) directives declare rules, written as queries,
  which hledger checks like balance assertions, eg `assert none daily  type:A balance:<0` (no asset account ever goes negative).
- **Amount expressions**: a posting amount can be an [arithmetic expression](/2.0/hledger.html#amount-expressions), like `($50.20 + $16.54) * 1.05`.
- **Commodity aliases**: [commodity aliases](/2.0/hledger.html#commodity-aliases) help unify a commodity's symbols/units.
- **Account aliases**: an [`alias:` tag](/2.0/hledger.html#account-aliases) on an account declaration gives it a shorter alternate name.

## hledger-ui and hledger-web

- **hledger-ui** updates automatically when your files change, shows lot details, and checks assert rules.
- **hledger-web** has had an extensive overhaul. It now provides all the main hledger reports, with charts,
  report options, paging, fast keyboard navigation, a dark mode, and security hardening.

<div>
<a href="/images/home-ui.png" class="highslide" onclick="return hs.expand(this, { captionText:'hledger-ui, showing a balance sheet valued in USD.' })"
><img src="images/home-ui-thumb.png" alt="The hledger-ui terminal interface, showing a balance sheet." style="width:210px; max-width:100%; margin:4px; vertical-align:top; border-radius:4px; box-shadow:0 1px 4px #0004;"></a>
<a href="/images/home-web.png" class="highslide" onclick="return hs.expand(this, { captionText:'hledger-web, showing a quarterly balance sheet valued in USD, with its chart.' })"
><img src="images/home-web-thumb.png" alt="The hledger-web web interface, showing a quarterly balance sheet with a chart." style="width:210px; max-width:100%; margin:4px; vertical-align:top; border-radius:4px; box-shadow:0 1px 4px #0004;"></a>
</div>

## Docs and examples

- **The manual** is [reorganised](/2.0/hledger.html) and easier to navigate,
  with more getting-started information at the start, and new/rewritten sections.
- **New examples** include file layouts, lot tracking, and CSV rules for PayPal, Kraken and SimpleFIN
  (see [examples/](https://github.com/hledgerorg/hledger/tree/main/examples)).

## hledger 2 and AI

<!-- keep synced with AI.md -->

Since 2026, in hledger 2.x, we are exploring ethical and effective use of AI to assist hledger development.
In brief:

- hledger, hledger-ui and hledger-web do not use AI at runtime.
- hledger developers use AI tools carefully (Level 5-6 on [this scale](https://www.visidata.org/blog/2026/ai/#self-assessed-ai-level-for-contributions)):
  a human directs, reviews and is responsible for every change, and each commit discloses the model and approximate tokens used.
  We don't use OpenAI, and don't accept AI-generated code in first-time contributions.
- We track and [report](AI.md#usage-report) our AI usage.
- Why: AI assistance made it possible to deliver robust lot and capital gains tracking,
  a complex feature that was long needed but too big for a part-time community project.
  It also allowed us to make hledger more secure, more correct, better tested, better documented, and much faster.
- Also: an efficient, reliable tool, built once with AI's help, can save much repeated AI computation
  by people who would otherwise ask an AI to do accounting calculations.
  I conjecture that moving AI computation upstream can [offset](AI.md#offset-scenarios)
  and could even reduce overall AI usage.
- hledger's use of AI as a dev tool is an experiment that we can stop at any time;
  we do not depend on AI to keep moving forward.

Our [AI policy](AI.md) gives more reasoning, rules, and evolving thoughts on the many open questions
(copyright, social and environmental costs, experience reports, discussions pro and con).

If you prefer to avoid hledger 2, hledger 1 is still a great tool,
and has had no AI-assisted development up to 1.52.1.
(hledger-web 1.52.2+, and hledger 1.52.5+, contain a few small but necessary security fixes made with AI assistance.)

## Next steps

- [Install](install.md) hledger 2
- [Upgrading to hledger 2](upgrading.md): checking your data and setup, and what might need changing
- [Release notes](relnotes.md): every change since hledger 1.52
- [Preview release notes](relnotes199.md): the 1.99.x previews, and 2.0's changes since the last of them
