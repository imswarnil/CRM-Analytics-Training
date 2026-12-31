---
title: "Multi-value fields in a recipe: how counts change"
nav: "Multi-value fields"
description: "A multi-select picklist can count as one long text or as separate values. See how the numbers differ and why synced Salesforce picklists need no extra setup."
lang: en
section: recipes
number: 17
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: /en/recipes/how-multi-value-fields-change-counts/
video: "r3jIhCy0wcw"
start: 447
end: 555
moments:
  - at: 447
    label: "Two uses of multi-value"
  - at: 471
    label: "Three records with colors"
  - at: 498
    label: "Counted as separate values"
  - at: 511
    label: "Counted as one text"
  - at: 535
    label: "Picked up by data sync"
questions:
  - q: "Three records hold Black, Black;White and Black;White;Red. What does a count by color show for a multi-value field?"
    a: "Black 3, White 2 and Red 1. The sum is six although there are three records, because each record counts once for every value it holds."
  - q: "Can you use a multi-value field in a recipe formula?"
    a: "Only with the multi-value functions, such as size to count the values or array_join to turn them into text. Most other transformations do not support these fields."
---
"Multi-value" means two different things in recipes.

The first is a **field** that holds several values, such as a multi-select picklist. The second is a **lookup** that returns several matches. This part is about the field.

Take three products: one black, one black and white, one black, white and red.

- Read as a multi-value field, black appears three times, white twice and red once. CRM Analytics knows that these are separate colors.
- Read as plain text, you get three groups with one record each, because every combination is its own value.

The first result answers "how many products come in black?". The second almost never helps.

For a multi-select picklist on a synced Salesforce object, sync should recognize the type, and you have nothing to set. In a dataflow you can set it on the digest node.

Tell your users that the bars of such a chart add up to more than the number of records. That is correct, but it looks wrong at first.
