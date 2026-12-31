---
title: "Inner join and duplicate rows in a recipe"
nav: "Inner join duplicates"
description: "Two opportunities and two cases on the same account become four rows. Follow a small example that shows how an inner join repeats records."
lang: en
section: datasets
number: 13
slug: how-an-inner-join-works
icon: circle-dot
permalink: /en/datasets/how-an-inner-join-works/
video: "y75FIZalPHU"
start: 868
end: 1198
moments:
  - at: 868
    label: "Three small sample tables"
  - at: 934
    label: "Accounts and cases"
  - at: 1006
    label: "Inner join opportunities and cases"
  - at: 1061
    label: "Two times two makes four"
  - at: 1131
    label: "The unique row is lost"
questions:
  - q: "What does an inner join return?"
    a: "Only rows whose key exists on both sides, with one result row for each matching pair. Rows without a match on either side are dropped."
  - q: "One account has 3 opportunities and 4 cases. How many rows does an inner join on AccountId give for it?"
    a: "Twelve, because every opportunity is paired with every case. The amount of each opportunity is then counted four times in a sum."
---
Small tables make joins easy to follow. Take four opportunities: two on account 1, one on account 2 and one with no account. Take three cases: two on account 1 and one on account 3.

Now inner join opportunities to cases on the account. Only account 1 is on both sides, so only its records survive. But the result has four rows, not two:

- opportunity 1 with case 1
- opportunity 1 with case 2
- opportunity 2 with case 1
- opportunity 2 with case 2

Each opportunity appears twice and so does each case. Sum the amount and you get double the real value. Count the rows and you get neither the number of opportunities nor the number of cases.

The join did what it should. It makes a row for each matching pair, and the account is not unique on either side.

Before you join, ask whether the key repeats on both sides. If it does, expect multiplied rows.
