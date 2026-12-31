---
title: "Left, right and full outer joins compared"
nav: "Left, right, full joins"
description: "See which records stay and which repeat in a left, right and full outer join, using the same four opportunities and three cases each time."
lang: en
section: datasets
number: 14
slug: left-right-and-full-joins-compared
icon: blend
permalink: /en/datasets/left-right-and-full-joins-compared/
video: "y75FIZalPHU"
start: 1198
end: 1368
moments:
  - at: 1198
    label: "Left join keeps the left side"
  - at: 1248
    label: "Matches still repeat"
  - at: 1278
    label: "Right join from the other side"
  - at: 1310
    label: "Full outer join keeps all"
  - at: 1351
    label: "Extra work in your charts"
questions:
  - q: "What is the difference between a left join and a full outer join?"
    a: "A left join keeps all rows from the left and only the matching ones from the right. A full outer join also keeps the rows on the right that have no match."
  - q: "Can a left join return more rows than the left table has?"
    a: "Yes. If a key on the left matches several rows on the right, the left row is repeated once for each match."
links:
  - title: "Ateko: The Beginner's Guide to Joins in CRM Analytics"
    url: https://cloudkettle.com/?p=17023
---
These three join types differ in which unmatched records they keep. The sample is the same as before: four opportunities, three cases, and only account 1 on both sides.

- **Left join**: all four opportunities stay. The two on account 1 appear twice because of their two cases, so you get six rows. The two without a case have empty case fields.
- **Right join**: all three cases stay. That gives five rows: the four pairs and the case that has no opportunity.
- **Full outer join**: nothing is lost. You get seven rows: the four pairs, two opportunities without a case and one case without an opportunity.

A right join is the same as a left join with the two inputs swapped. Many teams use only left joins, because they are easier to read.

"Keeps all records" does not mean "keeps each record once". In every version the pairs on account 1 repeat, so a plain sum of amount is too high. Whoever builds the chart must know that.
