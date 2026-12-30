# Automating downloads

hledger can download your new transactions and market prices, and import them into your journal, with one command:

```cli
$ hledger import -g
```

It doesn't know how to talk to your banks; you provide small scripts for that, and hledger runs them.
This page shows how to set that up from scratch, using [SimpleFIN](simplefin.md) (an aggregator of US bank data) as the example.
SimpleFIN has a public demo account, so you can try all of this before signing up for anything.
Any other source which can be downloaded with a command will work similarly.

**This page is for the current development version of hledger ([main](install.md#build-from-source)).**
`import -g` works in hledger 2.0 too, but these things used below are new in main:
`init --template get`, the `fetch` function in `getdata`, scripts asking for input, and the `dedup` rule.
If you are using 2.0, see the [notes for hledger 2.0](#notes-for-hledger-20).

This how-to assumes a unix-like system with bash, [curl](https://curl.se), [jq](https://jqlang.org) and python 3.

If you are new to importing CSV, you might like to read the [CSV tutorial](import-csv.md) first.

## How it works

Next to your main journal file, there are three directories:

- `data/` contains downloaded data, and `getdata`, a script which downloads it
- `rules/` contains [rules files](dev/hledger.md#csv), saying how to convert the data to transactions, usually one per bank account
- `prices/` contains market prices, and `getprices`, a script which downloads them

[`hledger get`](dev/hledger.md#get) runs the two scripts, and
[`hledger import`](dev/hledger.md#import) reads the rules files and adds the new transactions to your journal.
`hledger import -g` does both.

## 1. Create the files

If you are starting a new journal:

```cli
$ hledger init finance
$ export LEDGER_FILE=$PWD/finance/main.journal
$ cd finance
```

This includes an example data file and rules file. You won't need these:

```cli
$ rm data/bankofireland-checking.csv rules/bankofireland-checking.csv.rules
```

Or if you already have a journal, go to its directory and add just the scripts (existing files won't be changed):

```cli
$ hledger init --template=get .
$ mkdir -p rules
```

and add this line to your journal, so that reports can use the downloaded prices:

```journal
include prices/*.prices
```

Downloaded prices use standard currency codes. So if your journal uses a symbol like `$`, also declare the code as its alias
(add the tag to your existing `commodity` directive if you have one):

```journal
commodity $1000.00  ; alias:USD
```

## 2. Install the download scripts

For SimpleFIN there are [three scripts](scripts.md#simplefinsetup) in the hledger repo.
Save them in a directory in your `PATH`. Eg, if that includes `~/.local/bin`:

```cli
$ cd ~/.local/bin
$ for f in simplefinsetup simplefinjson simplefincsv; do curl -sSfO https://raw.githubusercontent.com/hledgerorg/hledger/main/bin/$f; chmod +x $f; done
$ cd -
```

They will be able to read your bank data, so do look them over first; they are short.

## 3. Set up getdata

SimpleFIN needs an access url, which contains a password.
The demo account's is public: `https://demo:demo@beta-bridge.simplefin.org/simplefin`.
To get your own later, see [hledger and SimpleFIN](simplefin.md#setup).

Edit `data/getdata`. Remove the "nothing to download yet" message, and uncomment and adjust the SimpleFIN lines:

```bash
export SIMPLEFIN_ACCESS_URL='https://demo:demo@beta-bridge.simplefin.org/simplefin'
fetch simplefin.json simplefinjson
```

`fetch` is a helper function defined in `getdata`: it runs a command (`simplefinjson`) and saves its output in a file (`simplefin.json`).
If the download fails, it keeps the old file, and goes on to the next one.

Now try it:

```cli
$ hledger get --transactions
Transactions: running data/getdata
getdata: fetching simplefin.json
  1 file saved: simplefin.json
```

`data/simplefin.json` now contains the last 30 days' transactions from all accounts.

**Keep your real access url secret.** If you keep these files in version control or share them,
don't write it in `getdata`; have `getdata` ask your password manager, eg: `export SIMPLEFIN_ACCESS_URL="$(pass simplefin)"`.
Scripts run by `get` can use the terminal, so it's fine if your password manager asks you to unlock it.

## 4. Write rules files

`data/simplefin.json` holds the data of all your accounts together (in the demo, a savings and a checking account).
Each account needs its own rules file, which selects just that account's data, by name.
So first, look up the accounts' names. `simplefincsv` converts the JSON to CSV,
beginning each account with an "account" line, showing the balance, institution, account name, currency, and id:

```cli
$ simplefincsv data/simplefin.json | grep '^"account"'
"account","114125.51","SimpleFIN Demo","SimpleFIN Savings","USD","Demo Savings"
"account","24302.23","SimpleFIN Demo","SimpleFIN Checking","USD","Demo Checking"
```

The rules files will have much in common, so put that in a shared file, `rules/_simplefin.rules`.
(`import` ignores files whose name begins with `_`.)

```rules
# Common rules for SimpleFIN data.

# skip the account line and the headings line
skip      2
fields    date, amount, payee, description, memo, id
currency  $

# recognise transactions seen before by their id
dedup     uid %id
```

Then `rules/simplefin-checking.rules`:

```rules
source    simplefin.json | simplefincsv - 'simplefin checking'
include   _simplefin.rules
account1  assets:bank:checking

if grocer
  account2 expenses:food
```

and `rules/simplefin-savings.rules`:

```rules
source    simplefin.json | simplefincsv - 'simplefin savings'
include   _simplefin.rules
account1  assets:bank:savings
```

In each file, the [`source`](dev/hledger.md#source) rule reads the same `data/simplefin.json`,
and `simplefincsv` extracts one account's transactions from it.
The text in quotes says which account: it is a case-insensitive regular expression,
matched against the institution, account name, and id shown above (eg `'simplefin savings'` matches "SimpleFIN Savings").
Make sure that it matches just one account.

(Don't add an [`archive`](dev/hledger.md#archive) rule here. It would move `simplefin.json` away after the first account was imported.)

## 5. Preview the import

```cli
$ hledger import --dry-run
would import 120 new transactions from simplefin-checking.rules, simplefin-savings.rules:

2026-11-25 Fishing bait
    assets:bank:checking                       $-163.36
    expenses:unknown                            $163.36

...
```

This doesn't change anything, so you can adjust your rules and repeat it until you're happy with the result.
It reads the data you already downloaded, without fetching it again.

## 6. Import

```cli
$ hledger import
imported 120 new transactions from simplefin-checking.rules, simplefin-savings.rules to ~/finance/main.journal
```

From now on, whenever you want to update your journal, run `hledger import -g`.
Overlapping downloads are no problem: transactions which were imported before are skipped.
Just run it often enough that you don't miss any (at least once every 30 days, with SimpleFIN).

(But the demo account changes its transactions' ids with every download, so its transactions are imported again after each `get`.)

`hledger import -g --dry-run` shows the download commands without running them, and previews importing the data you already have.

When you import from a real account for the first time, its balance in hledger will probably be wrong,
because the older transactions are missing. Add an [opening balances](5-minute-quick-start.md) transaction dated before the first imported transaction.

## Prices

`get` also downloads daily market prices, if your journal contains more than one currency or commodity.
The `prices/getprices` script installed by `init` can download currencies' prices without further setup.
For stock and cryptocurrency prices, it uses [pricehist](prices.md#pricehist), which you can install with, eg:

```cli
$ uv tool install pricehist
```

`get` runs the script for each commodity, and saves the prices in `prices/COMMODITY.prices`.
You can fetch only prices with `hledger get --prices`, and use them in reports with [`-V` or `-X`](dev/hledger.md#value-reporting), eg `hledger bal -V`.
Some currencies and commodities may need another price provider, or an API key; customise the script as needed.
See also [Getting prices](prices.md).

## Other sources

Add a `fetch` line to `data/getdata` for each download, and a rules file for each account. Eg:

- PayPal: `fetch paypal.json paypaljson`. See [paypaljson](scripts.md#paypaljson) and the example [paypal-json.rules](https://github.com/hledgerorg/hledger/blob/main/examples/csv/other/paypal-json.rules).
- A CSV file at a fixed address: `fetch mybank.csv curl -sSf https://...`
- A tool which saves files itself: just run it, without `fetch`. It will be running in the `data/` directory.

If a bank has no way to automate downloading, download its CSV files with your web browser.
`import` can still read those: `source` rules look in `~/Downloads` too, eg `source Checking1*.csv`.
More example rules are in [examples/csv](https://github.com/hledgerorg/hledger/tree/main/examples/csv).

## Updating the scripts

Upgrading hledger does not update your copies of these scripts.
Improvements to them are mentioned in the [release notes](relnotes.md).

| Script                                                                          | Usually installed in | To update                                    |
|---------------------------------------------------------------------------------|----------------------|----------------------------------------------|
| `getdata`                                                                       | `data/`              | Merge, since it contains your downloads      |
| `getprices`                                                                     | `prices/`            | Replace; or merge, if you have customised it |
| `simplefinsetup`, `simplefinjson`, `simplefincsv`, <br>`paypaljson`, `paypalcsv` | your `PATH`          | Replace                                      |

To merge `getdata` or `getprices`: rename your old script, run `hledger init --template=get .` to install the new one
(in the directory containing your main journal file), and copy your customisations to it.

To replace the others: repeat the download in step 2, with the names of the scripts you use.
But if your `simplefinjson` or `paypaljson` came from hledger 2.0.x or older, they may contain your credentials.
Move those to `getdata` first, as in step 3.

Then check the results with `hledger get`, and `hledger import --dry-run`.
If a script's CSV output has changed, you may need to update your rules files.

## Notes for hledger 2.0

You can follow this page with hledger 2.0, with these differences:

- In step 1, get the current versions of the scripts, instead of the ones installed by `hledger init`:

  - [getdata](https://github.com/hledgerorg/hledger/blob/main/hledger/embeddedfiles/file-layouts/default/data/getdata) - save this in `data/`
  - [getprices](https://github.com/hledgerorg/hledger/blob/main/hledger/embeddedfiles/file-layouts/default/prices/getprices) - save this in `prices/`

  and make them executable: `chmod +x data/getdata prices/getprices`.
  (If you have customised your old scripts, copy your changes to the new ones.
  Do replace `getprices` if it came from hledger 2.0 or 2.0.1, which had a [security problem](hledger.md#updating-getprices).)

- If you are adding these to an existing journal, `init --template get` is not available;
  create the `data`, `prices` and `rules` directories yourself.
  Add the `include prices/*.prices` line after you have downloaded some prices, since it's an error if there are no matching files.

- In step 4, leave out the `dedup` rule. New transactions will be detected by their date,
  so any which the bank adds late, with an earlier date, could be missed.

- Your `getdata` script can't ask for input, such as a password.

## Troubleshooting

`hledger setup` (in main) checks for common problems with the scripts and prices files. Also:

- **"failed", or "some data could not be fetched"**: see the messages near that. Often it's a temporary problem at the provider, so try again later.
  Meanwhile, `import -g` imports what it can.
- **"getdata is not executable"**: run the `chmod` command shown.
- **"command not found"**: install the script or program mentioned, somewhere in your `PATH`.
- **A message about one of your banks from `simplefincsv`**: SimpleFIN has a problem with that connection, and you may need to log in to their website to fix it.
  Your other accounts are not affected.
- **No new transactions, when you expect some**: check that `simplefincsv data/simplefin.json 'REGEX'`, with the regular expression from your rules file, shows them.
- **Too many transactions, or in the wrong account**: that regular expression may be matching more than one account.
