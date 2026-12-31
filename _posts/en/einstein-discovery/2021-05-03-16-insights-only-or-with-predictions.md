---
title: "Create a story: insights only or with predictions?"
nav: "Create your first story"
description: "Set the goal, choose between insights only and insights with predictions, and learn why the quick option is better for the first run on wide data."
lang: en
section: einstein-discovery
number: 16
slug: insights-only-or-with-predictions
icon: circle-plus
permalink: /en/einstein-discovery/insights-only-or-with-predictions/
video: "ihmdSFf7-6Y"
start: 350
end: 521
moments:
  - at: 350
    label: "Start from the dataset"
  - at: 356
    label: "Maximize Survived: Yes"
  - at: 373
    label: "Two types of story"
  - at: 415
    label: "Why the first run should be quick"
  - at: 469
    label: "The cost of a wrong field"
  - at: 500
    label: "Automatic or manual columns"
questions:
  - q: "You filtered a lens and then clicked Create Story. Which rows does the story use?"
    a: "All rows of the dataset. The filters and groups of the lens are not passed on, so set the filter in the story itself."
  - q: "When would you create a story with insights only?"
    a: "For the first runs on a large dataset with many columns. It is faster because no model is built, and you quickly see which fields to remove."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
You can start a story straight from the lens you were exploring. One warning: the filters and groups in that lens do not come along. The story reads the full dataset.

1. Set the goal: maximize **Survived** with the value **Yes**.
2. Choose the app where the story is saved.
3. Choose the type. **Insights only** finds the relations in the data. **Insights and predictions** also builds a model, and takes longer.
4. Let the tool pick the columns, or choose them yourself.
5. Create the story.

Imagine that you wait half an hour, open the result and see at once that one field should not be there. Removing it takes seconds, but then you wait again. Do the first rounds with insights only, clean up the columns, and build the model when the list is right.

Screens have changed since 2021. Salesforce now calls this creating a model, and some options look different, but the choices about goal and columns are the same.
