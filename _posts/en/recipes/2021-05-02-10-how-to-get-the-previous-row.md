---
title: "Get the previous row with lag in a recipe"
nav: "Previous row with lag"
description: "Turn on multiple row formula and use lag to read the row before. Partition by opportunity and order by date, or you get another deal's value."
lang: en
section: recipes
number: 10
slug: how-to-get-the-previous-row
icon: history
permalink: /en/recipes/how-to-get-the-previous-row/
video: "spvKiA4n-w4"
start: 554
end: 925
moments:
  - at: 554
    label: "Snapshots of the same deals"
  - at: 605
    label: "The previous amount"
  - at: 646
    label: "Turn on multiple row formula"
  - at: 764
    label: "Partition by opportunity"
  - at: 789
    label: "Order by snapshot date"
  - at: 873
    label: "Do the same for the stage"
questions:
  - q: "What is a window function in a recipe?"
    a: "A formula that can read other rows in the same group, such as the row before or a running total. Unlike an aggregate, it keeps every row."
  - q: "Lag returns the amount of a different opportunity. What is wrong?"
    a: "The partition is missing or uses the wrong field. Partition by opportunity ID so the formula never reads across two deals."
snippets:
  - title: "Previous amount (Multiple row formula on)"
    lang: text
    code: |
      Formula:       lag(Amount)
      Partition by:  OpportunityId
      Order by:      SnapshotDate, ascending
links:
  - title: "Salesforce Blogger: CRM Analytics Data Platform Best Practices"
    url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
The sample file holds the same few opportunities on several dates. On each row you want to see what the amount was one date earlier.

A normal formula sees one row at a time. To read other rows, open **Custom Formula** and turn on **Multiple row formula**. Then set:

- **Formula:** `lag(Amount)`, which reads the row before.
- **Partition by:** the opportunity. Rows are kept in separate groups, so one deal never gets the value of another.
- **Order by:** the snapshot date, ascending. "Before" has no meaning without an order.

Pick the output type, name the field "Previous Amount" and click Apply. Do the same with the stage field and choose text as output.

The first row of every deal has nothing before it, so it is null. That is not zero. For text you can set a default such as "N/A".

`lead` works the same way in the other direction. Salesforce lists the rest, such as `first_value` and `rank`, on its help page about window functions.
