# Calculate gain by hand

Last updated: 2026-12

This is a guide to calculating the unrealised capital gain/loss of investments
with the `balance --gain` report, when you record lots and capital gains by hand.
That is how it's done with hledger 1, which is what this page is mainly about.
(The same entries also work with hledger 2.)

hledger 2 can instead track lots for you: it keeps the lots and calculates the gains, with your choice of
[cost basis method](hledger.md#cost-basis-methods) (FIFO, LIFO, average cost..).
There's a brief example of that [at the end](#with-hledger-2);
for more, see [Start tracking lots](start-tracking-lots.md),
and [Unrealised gains](hledger.md#unrealised-gains) and [Realised gains](hledger.md#realised-gains) in the manual.

This guide assumes you've read [Tracking investments by hand](investments.md) and that you're
using the "simple" version of recording investment transactions laid
out there, using @ or @@. We'll use a subaccount for each lot,
and a FIFO (first in, first out) system for sales.
At the end we'll discuss how to adapt this for other systems.

## Buying

Let's say you start your year with $100:

```journal
2021-01-04 opening balances
    assets:cash                      $100.00
    equity:opening/closing balances
```

In January you decide to start investing in a stock you've been
monitoring:

```journal
P 2021-01-04 ABC $2
P 2021-01-11 ABC $3
P 2021-01-18 ABC $4

2021-01-19 buying stock
    assets:stocks:ABC:20210119   5 ABC @ $4.40
    assets:cash               $-22.00
```

Note that the stock was not bought at the exact market price we
recorded.

Looking at the gain report at this point tells us that we've lost $2:

```cli
$ hledger bal --gain
              $-2.00  assets:stocks:ABC:20210119
--------------------
              $-2.00
```

This is because if we sell at the last known market price, that is
what our loss will be. If we add `--infer-market-prices`, hledger will
use the purchase price as a market price (`P 2021-01-19 ABC $4.40`), making the gain
$0.

## Price changes

Let's say the market price grows some more in the following weeks:

```journal
P 2021-01-25 ABC $5
P 2021-02-01 ABC $6
```

We now see a profit of $8:

```cli
$ hledger bal --gain
               $8.00  assets:stocks:ABC:20210119
--------------------
               $8.00
```

We can also track the gain over time:

```cli
$ hledger bal --gain -W
Incremental gain in 2021-01-04..2021-02-07, valued at period ends:

                            || W01  W02     W03    W04    W05 
============================++================================
 assets:stocks:ABC:20210119 ||   0    0  $-2.00  $5.00  $5.00 
----------------------------++--------------------------------
                            ||   0    0  $-2.00  $5.00  $5.00 
```

We start out with our gain of $-2 as before. Since the value of the
stock increases by $1 every week and we bought 5 shares, we see a $5
increment in the following weeks. To see the total gain over time, add
the `-H` option.

At this point, you decide to buy some more shares:

```journal
2021-02-02 buying more stock
    assets:stocks:ABC:20210202   4 ABC @ $6.50
    assets:cash               $-26.00
```

Let's see what this does to our gain calculation:

```cli
$ hledger bal --gain
               $8.00  assets:stocks:ABC:20210119
              $-2.00  assets:stocks:ABC:20210202
--------------------
               $6.00
```

We still see the same gain for the first lot. The new lot has a gain
of $-2, decreasing our total gain to $6.

Unfortunately, in the next week the market price of the stock
decreases:

```journal
P 2021-02-08 ABC $5
```

Our gain report over time now looks like this:

```cli
$ hledger bal --gain -W -b 2021-01-18
Incremental gain in 2021-01-18..2021-02-14, valued at period ends:

                            ||    W03    W04     W05     W06 
============================++===============================
 assets:stocks:ABC:20210119 || $-2.00  $5.00   $5.00  $-5.00 
 assets:stocks:ABC:20210202 ||      0      0  $-2.00  $-4.00 
----------------------------++-------------------------------
                            || $-2.00  $5.00   $3.00  $-9.00 
```

We'll add some more prices, and then start selling our stock.

```journal
P 2021-02-15 ABC $6
P 2021-02-22 ABC $7
```

## Selling

We'll start off by selling some of our first lot:

```journal
2021-02-23 sell some stock
    assets:cash                $12.00
    assets:stocks:ABC:20210119  -2 ABC @ $4.40
    income:capital gains
```

This leaves us with the following gain report:

```cli
$ hledger bal --gain -W -b 2021-02-08
Incremental gain in 2021-02-08..2021-02-28, valued at period ends:

                            ||    W06    W07     W08 
============================++=======================
 assets:stocks:ABC:20210119 || $-5.00  $5.00  $-0.20 
 assets:stocks:ABC:20210202 || $-4.00  $4.00   $4.00 
----------------------------++-----------------------
                            || $-9.00  $9.00   $3.80 
```

At first glance, the negative value in the last column might seem
counterintuitive. Didn't we just make a profit on our sale? However,
our *unrealised* gain decreased by the sale. The *realised* gain is
recorded by the `income:capital gains` posting. Our income statement
tells us our realised gain:

```cli
$ hledger is
Income Statement 2021-01-04..2021-02-23

                      || 2021-01-04..2021-02-23 
======================++========================
 Revenues             ||                        
----------------------++------------------------
 income:capital gains ||                  $3.20 
----------------------++------------------------
                      ||                  $3.20 
======================++========================
 Expenses             ||                        
----------------------++------------------------
----------------------++------------------------
                      ||                      0 
======================++========================
 Net:                 ||                  $3.20 
```

The total value of the 3 shares remaining in the first lot increased by
$3 that week, and the 2 shares we sold took their $3.20 of gain with them,
leaving the $-0.20 we see in the last column of the gain report.

The next week, the price increases again, and we decide to sell all
our remaining stock:

```journal
P 2021-03-01 ABC $8

2021-03-02 sell remaining stock
    assets:cash                $54.00
    assets:stocks:ABC:20210119  -3 ABC @ $4.40
    assets:stocks:ABC:20210202  -4 ABC @ $6.50
    income:capital gains
```

This decreases our remaining unrealised gain to 0:

```cli
$ hledger bal --gain -W -H -b 2021-02-08
Historical gain in 2021-02-08..2021-03-07, valued at period ends:

                            || 2021-02-14  2021-02-21  2021-02-28  2021-03-07 
============================++================================================
 assets:stocks:ABC:20210119 ||      $3.00       $8.00       $7.80           0 
 assets:stocks:ABC:20210202 ||     $-6.00      $-2.00       $2.00           0 
----------------------------++------------------------------------------------
                            ||     $-3.00       $6.00       $9.80           0 
```

and our realised gain is now $18 in total (shown as negative, as usual for revenue):

```cli
$ hledger bal income
             $-18.00  income:capital gains
--------------------
             $-18.00
```

<a name="different-cost-base-calculations"></a>

## Other cost basis methods

The transactions above could easily be adapted for LIFO (last in, first out):
just sell from the most recent lot first.

For average cost (ACB, adjusted cost base), the shares are one pool with one cost per share,
so we don't need lot subaccounts.
Each sale uses the average cost of the shares held at that time,
which changes whenever we buy more.
We can record the new average cost on each purchase, by moving the shares
out at their old costs and back in at the new average cost.
That's optional, but it keeps the account's total cost in step with the average,
and sends any rounding difference to an equity account at that point
(with hledger 2, this sharing of cost is what `lots: AVERAGE` does automatically).
The journal might look like this:

```journal
2021-01-04 opening balances
    assets:cash                      $100.00
    equity:opening/closing balances

P 2021-01-04 ABC $2
P 2021-01-11 ABC $3
P 2021-01-18 ABC $4

2021-01-19 buying stock
    assets:stocks:ABC           5 ABC @ $4.40
    assets:cash               $-22.00

P 2021-01-25 ABC $5
P 2021-02-01 ABC $6

2021-02-02 buying more stock
    assets:stocks:ABC           4 ABC @ $6.50
    assets:cash               $-26.00
    ; re-pool the 9 shares at their new average cost, $48.00 / 9
    assets:stocks:ABC          -5 ABC @ $4.40
    assets:stocks:ABC          -4 ABC @ $6.50
    assets:stocks:ABC           9 ABC @ $5.33
    equity:rounding

P 2021-02-08 ABC $5
P 2021-02-15 ABC $6
P 2021-02-22 ABC $7

2021-02-23 sell some stock
    assets:cash                $12.00
    assets:stocks:ABC          -2 ABC @ $5.33
    income:capital gains

P 2021-03-01 ABC $8

2021-03-02 sell remaining stock
    assets:cash                $54.00
    assets:stocks:ABC          -7 ABC @ $5.33
    income:capital gains
```

The unrealised gain now follows the average cost, and goes to 0 when the last shares are sold:

```cli
$ hledger bal --gain -W -H -b 2021-02-08
Historical gain in 2021-02-08..2021-03-07, valued at period ends:

                   || 2021-02-14  2021-02-21  2021-02-28  2021-03-07 
===================++================================================
 assets:stocks:ABC ||     $-2.97       $6.03      $11.69           0 
-------------------++------------------------------------------------
                   ||     $-2.97       $6.03      $11.69           0 
```

The realised gain is still $18 in total, though it is shared differently between the two sales,
and 3 cents of it went to rounding:

```cli
$ hledger bal income equity:rounding
               $0.03  equity:rounding
             $-18.03  income:capital gains
--------------------
             $-18.00
```

If and how you deal with rounding depends on if and how you need to
report your capital gains to your tax authority.
Using more decimal places in the average cost (eg `@ $5.3333`) makes the rounding difference smaller.

## With hledger 2

With hledger 2's lot tracking, the same average cost example needs no cost calculations or gain postings.
Declare the commodity's cost basis method, and write just the purchases and sales at their actual prices:

```journal
commodity ABC                  ; lots: AVERAGE
account income:capital gains   ; type: G

2021-01-04 opening balances
    assets:cash                      $100.00
    equity:opening/closing balances

2021-01-19 buying stock
    assets:stocks:ABC           5 ABC @ $4.40
    assets:cash               $-22.00

2021-02-02 buying more stock
    assets:stocks:ABC           4 ABC @ $6.50
    assets:cash               $-26.00

2021-02-23 sell some stock
    assets:cash                $12.00
    assets:stocks:ABC          -2 ABC @ $6

2021-03-02 sell remaining stock
    assets:cash                $54.00
    assets:stocks:ABC          -7 ABC @@ $54
```

hledger keeps the average cost, and calculates each sale's gain from it, with no rounding left over:

```cli
$ hledger reg type:G
2021-02-23 sell some stock      income:capital gains        $-1.33        $-1.33
2021-03-02 sell remaining st..  income:capital gains       $-16.67       $-18.00
```

`hledger print -x` shows the gain postings it added,
and `bal --gain` and `holdings` show the unrealised gain as before.
See [Start tracking lots](start-tracking-lots.md), and [Cost basis methods](hledger.md#cost-basis-methods) in the manual.
