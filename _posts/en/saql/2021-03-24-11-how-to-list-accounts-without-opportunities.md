---
title: "List accounts with no opportunities in SAQL"
description: "Filter the matched list on is null, remove the helper column and check the result. Today an anti join gives the same list in fewer lines."
lang: en
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: "Keep only the gaps"
icon: filter-x
permalink: /en/saql/how-to-list-accounts-without-opportunities/
video: "i0cy9wol9Oo"
start: 305
end: 522
moments:
  - at: 305
    label: "Filter on is null"
  - at: 335
    label: "Or filter on a count of zero"
  - at: 364
    label: "Remove the helper column"
  - at: 414
    label: "Put it on the dashboard"
  - at: 444
    label: "Compare with the other list"
questions:
  - q: "What does an anti join do in SAQL?"
    a: "It returns the rows of the first stream that have no match in the second. A semi join is the opposite and returns only rows that have a match."
  - q: "Why can the filter on the empty account name not come before foreach?"
    a: "The null appears only after the two streams are matched and projected. Before that there is no such column to filter."
  - q: "How do you test for an empty value in SAQL?"
    a: "With is null and is not null. A comparison with == does not work, because null cannot be compared."
snippets:
  - title: "The way in the video"
    lang: saql
    code: |
      acc = load "accounts";
      opp = load "opportunities";
      q = cogroup acc by 'Name' left, opp by 'Account.Name';
      q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
      q = filter q by 'Opp_Account' is null;
      q = foreach q generate 'Name' as 'Name', 'count' as 'count';
  - title: "Shorter today: an anti join"
    lang: saql
    code: |
      acc = load "accounts";
      opp = load "opportunities";
      q = join acc by ('Id') anti, opp by ('AccountId');
      q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
      q = limit q 2000;
links:
  - title: "SAQL guide: semi and anti join"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
The matched list has a null for each account without opportunities. Two lines finish the job.

1. **Filter** the finished rows with `is null`. Only the accounts without a match stay.
2. **Project again** without the helper column. It was needed for the test, but it is empty in every row now.

You could also count the opportunities and keep the rows where that count is zero. Choose the version you find easier to read.

Then check the answer. Put a second chart next to it with the accounts that do have opportunities. No name should be in both. This takes one minute, and it catches a wrong field name, which would otherwise put every account in the list.

SAQL now has a shorter way that is not in the video: `join` with `anti`. It returns the rows of the first stream that have no partner in the second. Use it on the record ID, since two accounts can share a name.
