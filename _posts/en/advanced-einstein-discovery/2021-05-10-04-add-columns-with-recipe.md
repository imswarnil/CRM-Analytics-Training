---
title: "Add columns to a dataset with a recipe for a new story"
nav: "Add columns by recipe"
description: "Join three extra columns to the opportunities dataset with a recipe, run it, and create a second Einstein Discovery story from the result."
lang: en
section: advanced-einstein-discovery
number: 4
slug: add-columns-with-recipe
icon: table-properties
permalink: /en/advanced-einstein-discovery/add-columns-with-recipe/
video: "OIrIw3kVJ9c"
start: 503
end: 623
moments:
  - at: 503
    label: "Why add more columns"
  - at: 521
    label: "Start a recipe"
  - at: 547
    label: "Join the second dataset"
  - at: 566
    label: "Remove the duplicate ID and run"
  - at: 595
    label: "Create the second story"
questions:
  - q: "Which join would you use to add columns without losing rows?"
    a: "A Lookup or a Left Join from the main dataset, matched on a unique key. Lookup returns one matching row, so the row count stays the same."
  - q: "Why should an ID column stay out of a model?"
    a: "It is different on every row, so there is no pattern to learn from it. It only slows the run and can mislead the model."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
The first story is fine, but some useful columns live in another dataset: account executive, management consulting share and a code called VCode. A recipe can bring them together.

1. Create a recipe from the opportunities dataset and give it a clear name.
2. Add the second dataset and match on the opportunity ID.
3. Pick the three new columns.
4. Clear the second opportunity ID, because you already have one.
5. Run the recipe and follow its progress in Data Manager.
6. Open the new dataset in Analytics Studio and create a story from it.

Check the goal again. The tool suggests Amount every time, so you must choose **Is Won: true** once more. If you miss this, you get a complete story about the wrong question.

The recipe editor looks different today. You add a Join node and choose the join type yourself. Compare the row count before and after: if it grew, the key is not unique in the second dataset.
