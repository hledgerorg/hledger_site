# Why hledger ?

Why should you consider using hledger ? See below, and also the **[FAQ](faq.md)**.

<!-- toc -->

<a name="key-characteristics"></a>

## TLDR

**[hledger](index.md)** is free, user-friendly accounting software designed to be:

- **Dependable** - Your data stays local, private, version-controlled, and future-proof.
Plain text files work with your favorite text tools and never lock you in.
Features work as you'd expect, and are checked by thousands of automated tests.
[We'll pay you $50](REGRESSIONS.md) if you find or fix a regression bug.
- **Fast and light-weight** - Starts instantly, processes thousands of transactions per second ([benchmark](ledger.md#performance)).
Single executable, no database, no configuration required.
- **Versatile** - Track money, investments, cryptocurrencies, time, or any commodity using
[double-entry bookkeeping](accounting.md). Scales from personal use to business or institutional accounting.
- **Easy to understand and use** - Simple core concepts, and [command line](hledger.md), [terminal](hledger-ui.md) and [web](hledger-web.md) UIs that work out of the box.
Binaries for Windows, Mac and Unix, and [mobile apps](mobile.md) for data entry.
- **Compatible** - Can often read the same files as [Ledger](ledger.md), converts to and from [Beancount](beancount.md),
and exports CSV, JSON or SQL.
- **Scripting and automation friendly** - Plain text data formats, command line interfaces, CSV and JSON support,
and a [Haskell library](https://hackage.haskell.org/package/hledger-lib).
- **Free Software** - No purchase price or fees. Licensed under [GNU GPLv3+](https://www.gnu.org/licenses/gpl-3.0.html),
so you can always run, inspect, modify, or share it.
- **Actively maintained** - Regular releases since 2008 (quarterly since 2017), extensive documentation, active [support and community](support.md).

## How is it different from traditional accounting software ?

hledger is a **[plain text accounting](https://plaintextaccounting.org)** app, which means:

- Your data is in plain text files: readable by humans, easy to back up, and trackable with version control software such as Git.
  This helps with auditing, portability, and the longevity of your records.
- The format is easy to write or generate, and hledger checks it for many kinds of error,
  so you can be confident in your data and reports.
- Data and software stay on your computer, private and under your control, and work offline.
  If you want to collaborate, version control makes that easy.
- You can enter data with a text editor, a data entry UI, or by importing CSV from your banks.
- The command line interface is fast, and easy to script, automate, and integrate into your own workflows.
- The model is simple: put a log of transactions in, get reports out.
- It is light-weight and non-distracting, and good for learning double-entry bookkeeping.

## How is it different from other plain text accounting apps ?

hledger aims to be the easiest to use, most robust, and best documented plain text accounting app,
and has been one of the most actively developed and supported for many years.
See also [hledger and Ledger](ledger.md) and [hledger and Beancount](beancount.md).

## What can hledger do ?

hledger gives clarity and insight into your personal or business finances, time logs, or other dated quantitative data.
You provide a list of transactions (plain text or CSV), and hledger generates reports and interactive views.
(For how that might help you, see [below](#how-could-that-help-me-).)

<a name="for-your-goals"></a>
<a name="core-capabilities"></a>

hledger can:

- list transactions, payees, commodities, accounts, and statistics
- show account hierarchies, summarised to any depth
- show an account's transactions with running balances
- make balance sheets, income statements, cashflow and budget reports
- show multiple periods side by side
- filter by time period, account, or any other criteria
- rewrite or pivot account names to transform reports
- show costs, selling prices, and market values in any currency
- track investment lots and holdings, and calculate rates of return
- chart balances, balance changes, account registers and investment holdings over time, in the terminal, as SVG or HTML, or in the web UI
- read journal, timeclock, timedot, and CSV/SSV/TSV files, and combine several files
- output text, HTML, CSV, TSV, FODS spreadsheets, JSON, SQL, or SVG charts, and write data as journal, Ledger or Beancount files
- generate recurring transactions, forecasts, extra postings, and interest transactions by rule
- help you enter transactions, or import them from banks and other sources
- run as a live-updating terminal UI, a web app for remote or multi-user browsing and data entry, or a JSON web API
- be used as a library in Haskell scripts or programs

More examples: [Charts and Graphs](charts.md) • [HTML reports](report-examples.md#income-statement-2012-01-012014-10-11) • [Working with other software](doc.md#other-software) • [Investing and trading](doc.md#investing-and-trading) • [Scripts and addons](scripts.md)

## How could that help me ?

- More clarity, transparency and accountability, for yourself or others
- Know what you owe, or who owes you
- Know where the money went; steer your spending
- Know how you spent your time; easy client invoicing
- More foresight and ability to plan; avoid overdrafts, late fees, cashflow crunches
- Know all the numbers you need for tax reporting; know how much to save for estimated taxes
- Less stress, fear or overwhelm
- More satisfaction, empowerment, and prosperity!

## What problems does hledger solve ?

Do any of these apply to you ?

- **I want to track finances with familiar tools and a minimum of fuss.**
  hledger's syntax is quick to learn, your data works with your usual text tools,
  and a single executable gives useful reports right away, with no configuration.
- **I have no effective accounting system, and financial chaos or worry.**
  (This was my situation when I started writing hledger.)
  A system that records your financial activity and gives you clarity is a huge help.
  hledger lets you start simply and grow, with documentation and a supportive community.
- **My reports are sometimes wrong, and I can't rely on them.**
  Double-entry bookkeeping, the standard for serious accounting, is very good at preventing errors, and hledger is built around it.
  (You can do single entry with hledger too, if you like.)
- **I'm confused by accounting, and want to get better at it.**
  With hledger you work hands-on with double-entry bookkeeping and journal entries,
  with little distracting software or jargon, and a community to ask.
- **I tried plain text accounting, but found it hard to get started.**
  hledger aims to give a smooth start, with standard reports and simple UIs that work out of the box,
  up to date documentation, and active chat rooms.
- **My paper system or spreadsheet is too much work, too error prone, or too limiting.**
  hledger can import bank data, checks your data for errors, scales to large files, and has flexible reports.
- **I worry about losing or messing up my financial records.**
  Plain text files are small, easy to back up, and ideal for version control, which lets you review every change and undo mistakes.
  Most hledger commands only read your data; those that change files are clearly identified.
- **My accounting software is expensive, online-only, slow, hard to leave, or not improving.**
  hledger is actively maintained free software that runs offline on your own computer, starts instantly,
  and stores data in an open format that several other apps can read.
- **I need accurate time reports.**
  hledger reads two time logging formats, so time reports are as easy as financial ones.

## When might hledger not be a good choice ?

hledger is not yet ..

- easy for completely non-technical people to install and use without help
- easy to use on a phone
- equipped with mature, polished GUIs
- able to download directly from banks and financial institutions
- masterable in a day (or a week..)

Plain Text Accounting, and Double Entry Bookkeeping and Accounting generally, are deep and rich topics.
As a newcomer you might feel there's both too much and not enough to read;
too much flexibility, and not enough structure or guidance.

You may need to [pace yourself](doc.md),
ask the [chat](support.md) for tips,
and learn through hands-on practice.
