---
title: "Check the result of a multi-value lookup"
nav: "Check the result"
description: "Open the new dataset in a lens: one row per account, a sum for the case count and a filter by case number. Do not group by the multi-value field."
lang: en
section: recipes
number: 19
slug: how-to-check-a-multi-value-lookup
icon: scan-search
permalink: /en/recipes/how-to-check-a-multi-value-lookup/
video: "r3jIhCy0wcw"
start: 800
end: 1015
moments:
  - at: 800
    label: "Join, lookup and multi-value compared"
  - at: 838
    label: "Text is listed, numbers are added"
  - at: 865
    label: "One row for each account"
  - at: 892
    label: "Sum the counter"
  - at: 917
    label: "Group by case number only to test"
  - at: 966
    label: "Good and bad uses on a dashboard"
questions:
  - q: "How do you prove that a multi-value lookup did not change the grain?"
    a: "Compare the row count before and after. Then group by the account ID and check that every account still has one row."
  - q: "On a dashboard, what should you do with a multi-value field: group or filter?"
    a: "Filter. Choosing one case number finds its account quickly. Grouping by the field on a live dashboard is slow."
---
Open the dataset in a lens and make three checks.

1. **Rows.** Count them. The number must equal the number of accounts, here 1,001. More rows means the join repeated something.
2. **Counter.** Sum the case counter by account. It shows five cases for an account that still has a single row.
3. **List.** Group by case number once, as a test. You see the five numbers that belong to the account.

What the lookup did depends on the type of field. Numbers were added together. Text became a list of values. Keep dates out of it.

On a real dashboard, use the parts that are cheap: count the accounts, sum the counter, or filter by one case number to find its account. Do not group a chart by the list. It is slow, and every account appears under each of its cases.

A typical use is a team field, where several people work on one record.
