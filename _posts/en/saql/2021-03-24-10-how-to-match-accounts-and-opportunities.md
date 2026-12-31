---
title: "Accounts without opportunities: match them in SAQL"
description: "Which accounts have no opportunities? Match accounts and opportunities with a left cogroup. The accounts without a partner show an empty value."
lang: en
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: "Match and see the gaps"
icon: unplug
permalink: /en/saql/how-to-match-accounts-and-opportunities/
video: "i0cy9wol9Oo"
start: 1
end: 305
moments:
  - at: 1
    label: "Questions about what is missing"
  - at: 40
    label: "Recipe or query?"
  - at: 77
    label: "Prepare the two queries"
  - at: 134
    label: "Check the dataset and field names"
  - at: 221
    label: "Write the left cogroup"
  - at: 262
    label: "Read the empty values"
questions:
  - q: "When should you find accounts without opportunities in a recipe and not in SAQL?"
    a: "When the datasets are very large or many dashboards need the answer. The recipe calculates it once, and the dashboard only filters on a flag."
  - q: "Why must accounts be on the left side of this cogroup?"
    a: "A left cogroup keeps every group of the first stream. The accounts are what you want to keep, even when they have no match."
snippets:
  - title: "Every account, with its match"
    lang: saql
    code: |
      acc = load "accounts";
      opp = load "opportunities";
      q = cogroup acc by 'Name' left, opp by 'Account.Name';
      q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
      q = limit q 2000;
links:
  - title: "SAQL guide: cogroup"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"Show me all accounts without opportunities" is a common request, and a difficult one, because you ask for records that do not exist. A normal chart on opportunities cannot show them.

The idea is to match two lists and look at the gaps:

1. Put a query on accounts and one on opportunities on the dashboard, both by account name.
2. In SAQL, load both datasets.
3. Use `cogroup` with `left`, so every account stays, with or without a match.
4. Show the account name from both sides, and a count.

Accounts with deals have a name in both columns. The others have a null in the second one. Those are the accounts you are looking for.

Check the names before you run it. `opportunity` and `opportunities` can both exist in one org, and the account field may be called `Account.Name` or `AccountId.Name`.

With tens of millions of rows, do this in a recipe instead of on every page load.
