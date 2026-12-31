---
title: "Sort by stage order with case"
description: "Give each sales stage a number with a case statement in a compare table, sort by that column and hide it, so the chart follows your sales process."
lang: en
section: compare-tables
number: 4
slug: how-to-sort-in-your-own-order
nav: "Custom sort order"
icon: arrow-down-narrow-wide
permalink: /en/compare-tables/how-to-sort-in-your-own-order/
video: "N9PnO2TVC1o"
start: 504
end: 852
moments:
  - at: 504
    label: "The problem with stage order"
  - at: 531
    label: "Group by stage and clone the count"
  - at: 595
    label: "How a case statement is written"
  - at: 634
    label: "Give each stage a number"
  - at: 702
    label: "Quotes for fields and values"
  - at: 727
    label: "Sort by the new column and hide it"
  - at: 789
    label: "Recipe, SAQL or compare table?"
questions:
  - q: "How do you sort a chart by sales stage and not by name or amount?"
    a: "Create a numeric order column, with a case statement in a compare table or in the recipe. Sort by it, then hide it."
  - q: "When should the sort order be built in the recipe?"
    a: "When more than one dashboard needs it. You maintain the list in one place, and a new stage is added once. The compare table is fine for a single chart."
  - q: "In SAQL, what is the difference between single and double quotes?"
    a: "Single quotes go around field names and double quotes go around text values. Numbers have no quotes."
snippets:
  - title: "Hidden order column"
    lang: saql
    code: |
      case
        when 'StageName' == "Qualification" then 1
        when 'StageName' == "Perception Analysis" then 2
        when 'StageName' == "Closed Won" then 3
        when 'StageName' == "Closed Lost" then 4
        else 5
      end
---
A chart can sort by its measure or by the alphabet. Sales stages need neither: they should follow the sales process. If the order was not prepared in the recipe, a hidden column in a compare table solves it.

1. Create a query grouped by stage, with the count of rows.
2. Remove any sorting, switch to **Compare Table** and clone the count.
3. Edit the clone and name it Hidden Order.
4. Write a `case` statement that gives each stage a number.
5. Apply, then sort this column ascending.
6. Hide the column and go back to the bar chart. The order stays.

Put field names in single quotes and text values in double quotes. Every `case` closes with `end`.

A stage you forget falls into `else`, so all forgotten stages get the same number and appear in no clear order. If several dashboards need this order, build it in the recipe.
