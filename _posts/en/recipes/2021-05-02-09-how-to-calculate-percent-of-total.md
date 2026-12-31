---
title: "Percent of account total with an Aggregate node"
nav: "Percent of a total"
description: "Sum opportunities by account with an Aggregate node, look the total up to each row and calculate every deal's share of its account."
lang: en
section: recipes
number: 9
slug: how-to-calculate-percent-of-total
icon: percent
permalink: /en/recipes/how-to-calculate-percent-of-total/
video: "spvKiA4n-w4"
start: 165
end: 546
moments:
  - at: 165
    label: "The total you want on each row"
  - at: 213
    label: "Aggregate the amount by account"
  - at: 251
    label: "Load the dataset a second time"
  - at: 289
    label: "Look the total up"
  - at: 369
    label: "Calculate the percent"
  - at: 496
    label: "Other uses for aggregated data"
questions:
  - q: "Why is a lookup safe after an Aggregate node?"
    a: "The aggregate has exactly one row for each group. The lookup finds one match, so no rows are lost or repeated."
  - q: "When would you give a dashboard an aggregated dataset?"
    a: "When users may see a team total but not the deals behind it, or when the details are not needed and fewer rows make the queries faster."
---
An account has three deals of 50, 100 and 50. Next to each deal you want the account total of 200, so you can show 25, 50 and 25 percent.

1. Load the opportunity dataset and add an **Aggregate** node. Sum the amount and group rows by account ID.
2. Load the same dataset again as a second input. This one keeps all the deals.
3. Join them with the deals on the left. Use a lookup on account ID and a prefix for the total.
4. Add a formula: amount divided by the total, times 100.
5. Add an output node and run the recipe.

Group by the ID and not by the name. Two accounts called "Acme" would share one total.

Rename the total as soon as you can. "Sum of Amount" says nothing about the level it belongs to.

The account total is now repeated on every deal, so summing that column gives far too much. Hide it from the dataset if only the percent is needed.
