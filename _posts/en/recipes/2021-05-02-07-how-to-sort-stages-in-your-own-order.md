---
title: "Sort stages in your own order with a recipe"
nav: "Custom sort order"
description: "Charts sort stage names from A to Z. Put a number in front of each stage with a case formula, and funnels follow your sales process."
lang: en
section: recipes
number: 7
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: /en/recipes/how-to-sort-stages-in-your-own-order/
video: "RwAjt3m4uBU"
start: 1432
end: 1591
moments:
  - at: 1432
    label: "Why A to Z is wrong for stages"
  - at: 1465
    label: "Open a custom formula"
  - at: 1479
    label: "Write one line for each stage"
  - at: 1529
    label: "Else catches the other stages"
  - at: 1569
    label: "Check the new column"
questions:
  - q: "How do you show sales stages in process order on a chart?"
    a: "Create a field in the recipe that puts a number before each stage name, then group and sort by that field."
  - q: "Why write 01 and not 1 in front of a stage name?"
    a: "The field is text, so it sorts character by character. With ten or more values, \"10\" would come before \"2\". Two digits avoid that."
snippets:
  - title: "Stages with a number in front"
    lang: text
    code: |
      case
        when StageName = 'Prospecting' then '01 - Prospecting'
        when StageName = 'Qualification' then '02 - Qualification'
        when StageName = 'Closed Won' then '03 - Closed Won'
        else '99 - Not mapped'
      end
---
A funnel should run from the first stage to the last. A chart does not know your sales process, so it sorts by letter or by size.

The fix is a new text field with the position in front of the name: "01 - Prospecting", "02 - Qualification" and so on. Sorting that field from A to Z gives the right order everywhere.

1. Select the stage column and open **Custom Formula**.
2. Write a `case` with one `when` for each stage. Use the field's API name, `StageName`, not its label.
3. Add an `else` for anything you did not list.
4. Set the output type to text, name the field and click Apply.

Copy the stage names from Salesforce Setup. One different letter sends the rows to `else`.

The weak point is maintenance. If someone adds a stage next year, it falls into "Other" until you edit the recipe. Put a clear label there, such as "99 - Not mapped", so the gap is easy to see.
