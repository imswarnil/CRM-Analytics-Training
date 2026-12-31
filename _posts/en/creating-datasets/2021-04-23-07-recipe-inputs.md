---
title: "Create a recipe from Salesforce objects"
nav: "Start a recipe"
description: "Start a recipe, choose Opportunity, Account and User as inputs, and select only the fields you need so the finished dataset stays easy to use."
lang: en
section: creating-datasets
number: 7
slug: recipe-inputs
icon: chef-hat
permalink: /en/creating-datasets/recipe-inputs/
video: "-0mp2mUjyVI"
start: 1698
end: 1882
moments:
  - at: 1698
    label: "The same dataset, a second way"
  - at: 1740
    label: "Open a new recipe"
  - at: 1785
    label: "Synced objects and datasets"
  - at: 1826
    label: "Select fields"
  - at: 1855
    label: "Inputs are not connected yet"
questions:
  - q: "What can you use as input for a recipe?"
    a: "Synced Salesforce objects, synced tables from other connections, and datasets that already exist, including ones from a CSV upload. One recipe can mix them."
  - q: "Why not bring every field into a recipe?"
    a: "Wide datasets are harder to explore, take longer to process and may hold fields people should not see. You can add a field later when somebody needs it."
links:
  - title: "Trailhead: Data Preparation and Recipes"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Now build the same opportunity dataset with a recipe.

1. In Data Manager, open the recipes list and create a new recipe. Choosing to build a dataset from existing data in Analytics Studio brings you to the same place.
2. Add input data. The list mixes synced objects with datasets, so look at the type or source of each entry before you tick it.
3. Select Opportunity, Account and User.
4. Choose fields for each object, then continue.

You can take all fields with one click, which the dataset builder does not offer. It is fine for a quick test. For real work, choose. An object with 300 fields gives a dataset nobody wants to scroll through.

After this step you see three separate nodes on the canvas. Nothing links them. In a recipe, connecting them is your job, which also gives you more control.

If an object is not in the list, it has not been synced yet. Add it to the connection first.
