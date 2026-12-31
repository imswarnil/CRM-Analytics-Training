---
title: "Label a change as up or down in a recipe"
nav: "Went up or down"
description: "Compare a value with the row before it, label the change Up, Down or No change, and handle the first row, which has nothing to compare with."
lang: en
section: recipes
number: 11
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: /en/recipes/how-to-label-a-change-up-or-down/
video: "spvKiA4n-w4"
start: 925
end: 1124
moments:
  - at: 925
    label: "Difference from the previous row"
  - at: 966
    label: "A case for up or down"
  - at: 1019
    label: "Fix the error in the field name"
  - at: 1032
    label: "Nulls get the wrong label"
  - at: 1044
    label: "Test for null first"
  - at: 1081
    label: "Add the output and run"
questions:
  - q: "Why must the null test come first in a case statement?"
    a: "The first true condition wins, and a comparison with null is never true. Without the test, those rows fall into else and get a label that is not correct."
  - q: "How do you find opportunities whose amount dropped since the last snapshot?"
    a: "Compare each amount with lag of the amount, partitioned by opportunity and ordered by date. Save the result as a field and filter on it."
snippets:
  - title: "Label the change (Multiple row formula on)"
    lang: text
    code: |
      case
        when lag(Amount) is null then 'N/A'
        when current(Amount) > lag(Amount) then 'Up'
        when current(Amount) < lag(Amount) then 'Down'
        else 'No change'
      end
---
Once you can read the row before, you can say what happened: did the amount rise or fall?

Use a **Multiple row formula** again, with the same partition and order. Write a `case` with these tests, in this order:

1. No row before: "N/A".
2. Current amount is higher: "Up".
3. Current amount is lower: "Down".
4. Anything else: "No change".

The null test must be first. The video leaves it out at the start, and the first row of each deal gets a label although there is nothing to compare.

Be careful with the direction too. The formula on screen takes the previous amount minus the current one. If that is below zero, the amount went **up**, but the video labels it down. Comparing the two values directly, as in the snippet, is harder to get wrong.

Field names in formulas are case sensitive here, so "amount" in place of "Amount" gave an error. Pick the name from the list.

Check three rows by hand before you run it.
