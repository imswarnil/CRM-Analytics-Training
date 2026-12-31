---
title: "Explore a dataset in a CRM Analytics lens"
nav: "Explore a dataset"
description: "Open a dataset, change the measure, group and split the bars, show only the top three, and filter the rows, without writing any code."
lang: en
section: lens-and-explorations
number: 2
slug: explore-a-dataset
icon: chart-bar
permalink: /en/lens-and-explorations/explore-a-dataset/
video: "G3NLtd5A1VM"
start: 175
end: 334
moments:
  - at: 175
    label: "Open the dataset"
  - at: 200
    label: "Change the measure"
  - at: 230
    label: "Group and split the chart"
  - at: 257
    label: "Undo your steps"
  - at: 269
    label: "Show the top three"
  - at: 319
    label: "Add a filter"
questions:
  - q: "How do you show the top 10 accounts by amount in a lens?"
    a: "Set the measure to the sum of amount, group by account name, sort from high to low, then set the query limit to 10."
  - q: "What is the difference between a filter and a query limit?"
    a: "A filter removes rows before the numbers are calculated. A limit only cuts how many result rows are shown, so its effect depends on the sort order."
snippets:
  - title: "Top three accounts by amount"
    lang: saql
    code: |
      q = load "Opportunities";
      q = group q by 'AccountId.Name';
      q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'Total';
      q = order q by 'Total' desc;
      q = limit q 3;
---
Select a dataset in Analytics Studio and it opens as a lens, with one bar that counts all rows. If a new one is missing, refresh the page.

From here you shape the question:

- **Measure**: select its name to change the count of rows to, for example, the sum of amount. You can add a second one.
- **Group**: choose a field for the bars, such as account type.
- **Trellis**: split the chart into small charts, one for each opportunity type.
- **Filter**: keep only some rows, by dimension, date or measure.
- **Query limit**: show only the first few results.

Undo takes you back one step at a time, so try things freely.

The limit causes the most mistakes. It cuts the list after sorting. Sort the amount from high to low and a limit of three gives the best three. Sort the other way and you get the worst three. With no sort at all, the three you see mean nothing.
