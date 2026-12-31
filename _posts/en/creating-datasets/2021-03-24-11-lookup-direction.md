---
title: "Why a lookup loses rows in CRM Analytics"
nav: "Lookup in wrong direction"
description: "A lookup returns one match only. See why going from accounts to opportunities loses records, and which other options bring all of them."
lang: en
section: creating-datasets
number: 11
slug: lookup-direction
icon: arrow-up-right
permalink: /en/creating-datasets/lookup-direction/
video: "y75FIZalPHU"
start: 424
end: 657
moments:
  - at: 424
    label: "Accounts that need opportunities"
  - at: 473
    label: "The result you would expect"
  - at: 517
    label: "What the lookup returns"
  - at: 570
    label: "The rule to follow"
  - at: 615
    label: "Other ways to solve it"
questions:
  - q: "You look up from Account to Opportunity and the total amount is too low. Why?"
    a: "The lookup brings back one opportunity for each account and leaves out the rest. Start from Opportunity, or group opportunities by account before you join them."
  - q: "How can you show the total opportunity amount on an account dataset?"
    a: "In a recipe, aggregate opportunities by AccountId first. The result has one row per account, so a lookup from Account finds exactly one match."
---
Suppose you hold a list of accounts and somebody wants their opportunities next to them. A lookup from account to opportunity looks right, and it runs without an error. The result is wrong.

A lookup returns a single matching record. An account with one opportunity is fine. One with three opportunities gets one of them, and the other two vanish without a message. An account with none stays in the list with empty fields.

So follow this rule: look up from the detailed object to its parent. Opportunity to account works, because there is one account to find. Account to opportunity does not.

If you do need the other direction, you have choices:

- Aggregate the opportunities by account, then look up the totals.
- Use a multi-value lookup when you need a list of values.
- Keep two datasets and connect them on the dashboard, or blend them in a SAQL query.

Compare the total before and after a lookup. That one check catches this mistake.
