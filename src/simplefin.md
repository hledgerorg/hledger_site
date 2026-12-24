# hledger and SimpleFIN

<https://simplefin.org> is a small-developer-friendly aggregator of US bank data -
like Plaid or Yodlee, but simpler and cheaper.
SimpleFIN works well as an import source for hledger.

Ideally your banks would run their own simplefin servers, 
but in practice you'll be using [SimpleFIN's server](https://beta-bridge.simplefin.org).
You authenticate directly with your banks, operations are read only, SimpleFIN apparently sees only encrypted data
(you can optionally grant temporary unencrypted access for diagnosing problems).

## Setup

1. Save the [simplefinsetup, simplefinjson and simplefincsv](scripts.md#simplefinsetup) scripts in your `PATH`.
2. Sign up at [SimpleFIN's server](https://beta-bridge.simplefin.org), connect your banks, and create a setup token for a new app connection.
3. Run `simplefinsetup`, and paste the setup token when asked. It prints your access url.
   (A setup token works only once, so save the access url; and keep it secret.)
4. Provide the access url to `simplefinjson`, in the `SIMPLEFIN_ACCESS_URL` environment variable.
   (Older versions of the script don't read this; get the current one, or paste the url into the script.)

## Downloading and importing

With hledger 2.0 or newer, you can download and import everything with `hledger import -g`.
[Automating downloads](automating-downloads.md) shows how to set this up (it is written for hledger 2.1).

With hledger 1.50 or newer, you can do it in two steps. For each bank account, create a [rules file](hledger.md#csv) with
a [source rule](hledger.md#source) which reads that account's data:

```rules
source ./simplefin.json | simplefincsv - 'my bank name.*checking'
skip     2
fields   date, amount, payee, description, memo, id
currency $
account1 assets:bank:checking
```

Then every day, or as needed, in the same directory:

1. Download all accounts' recent transactions:\
  `simplefinjson >simplefin.json`
2. Import new transactions to your journal (or see a preview):\
  `hledger import *.rules [--dry-run]`

## See also

- <https://github.com/simplefin/sfin2ledger> an older converter (2016)
