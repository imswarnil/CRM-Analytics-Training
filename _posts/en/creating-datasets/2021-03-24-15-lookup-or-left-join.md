---
title: "Lookup or left join: which one to use?"
nav: "Lookup or left join"
description: "A lookup never adds rows; a left join can. Learn when both give the same result and what happens when you swap the left and right side."
lang: en
section: creating-datasets
number: 15
slug: lookup-or-left-join
icon: git-compare
permalink: /en/creating-datasets/lookup-or-left-join/
video: "y75FIZalPHU"
start: 1369
end: 1626
moments:
  - at: 1369
    label: "Lookup from opportunities to cases"
  - at: 1402
    label: "The second case is missing"
  - at: 1468
    label: "When a left join gives the same result"
  - at: 1542
    label: "Swap the two sides"
  - at: 1608
    label: "Know your left and right"
questions:
  - q: "What is the difference between a lookup and a left join in a recipe?"
    a: "Both keep all rows from the left. A lookup adds at most one match to each row, so the row count stays the same. A left join returns every match and can repeat rows."
  - q: "When do a lookup and a left join give the same result?"
    a: "When the key is unique on the right side. For example, each opportunity has one account, so both return one row per opportunity."
  - q: "How do you check that a join did not repeat rows?"
    a: "Compare the row count before and after it, or compare the count of rows with the unique count of the ID in the new dataset."
---
Both a lookup and a left join keep every row on the left. They differ when the right side has more than one match.

A **lookup** from opportunities to cases returns four rows for four opportunities. Each gets one case at most. The second case on the account is left out, and you should not count on a certain one being chosen. Your amounts are right, but your cases are incomplete.

A **left join** returns all the cases and repeats opportunities to make room.

If the right side has one match for each key, the two agree. Opportunity to account is like that. Turn it around, account on the left, and a left join repeats every account that has several opportunities. Counting accounts now gives too many.

For adding parent fields, choose the lookup. If the parent key is not as unique as you thought, a lookup still protects your row count, while a left join does not.

Before any join, say what one row means on each side.
