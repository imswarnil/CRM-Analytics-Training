---
title: "Bring case numbers and counts to accounts"
nav: "Cases on accounts"
description: "Add a counter of 1 to every case, then use Lookup Multiple Values. Each account keeps one row and gets its list of cases and the total count."
lang: en
section: recipes
number: 18
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: /en/recipes/how-to-bring-cases-to-accounts/
video: "r3jIhCy0wcw"
start: 555
end: 797
moments:
  - at: 555
    label: "Cases on the account level"
  - at: 586
    label: "Why a join repeats accounts"
  - at: 640
    label: "Add a counter to each case"
  - at: 682
    label: "Connect cases to accounts"
  - at: 711
    label: "Choose Lookup Multiple Values"
  - at: 725
    label: "Drop fields you do not need"
questions:
  - q: "Where do you set a multi-value lookup in a recipe?"
    a: "In the Join node. Choose the type Lookup and then select Lookup Multiple Values."
  - q: "You only need the number of cases per account. Is a multi-value lookup the best way?"
    a: "No. Aggregate cases by account and look up the count, which is lighter. Use multiple values when you also need the list, for example to filter accounts by case number."
snippets:
  - title: "Case Counter (output type: number)"
    lang: text
    code: |
      1
---
You want one row for each account and, on that row, its cases. A join gives two rows for an account with two cases. A single lookup keeps one row but brings one case. A lookup with multiple values keeps the row and brings both.

1. Load accounts and cases.
2. On the cases, add a formula that returns 1 for every row. Name it "Case Counter". It is a number with one digit.
3. Drop every case field you do not need. Keep the account ID, the case number and the counter.
4. Join the cases to the accounts, with accounts on the left. Choose **Lookup** and match on account ID.
5. Select **Lookup Multiple Values** and set the prefix "Cases".
6. Add an output node, then save and run.

The counter is there because this lookup adds numbers together. Five cases with a 1 give 5.

Step 3 is the one people skip. This lookup is heavy, and each extra field makes it slower.
