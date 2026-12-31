---
title: "What a recipe can do"
nav: "What a recipe can do"
description: "A recipe reads synced objects and datasets, joins and cleans them, adds fields and writes one dataset. See the jobs it can do before you build one."
lang: en
section: recipes
number: 1
slug: what-a-recipe-can-do
icon: cooking-pot
permalink: /en/recipes/what-a-recipe-can-do/
video: "RwAjt3m4uBU"
start: 19
end: 139
moments:
  - at: 19
    label: "Where recipes sit in the data layer"
  - at: 45
    label: "Sources that can feed a recipe"
  - at: 72
    label: "Recipe or dataset builder"
  - at: 99
    label: "The list of jobs a recipe can do"
questions:
  - q: "Why should you prepare data in a recipe and not in each dashboard?"
    a: "The work is done once, when the recipe runs. Every dashboard then uses the same field with the same definition, and queries have less to calculate."
  - q: "Would you choose a recipe or a dataflow for a new job?"
    a: "A recipe. Salesforce recommends recipes for new work, and they have join types and machine learning transformations that dataflows do not have."
links:
  - title: "Trailhead: Prepare Your Data"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
A recipe sits between your raw data and your dashboards. It reads data that is already in CRM Analytics, changes it and saves the result.

The input can be a synced Salesforce object, a synced table from another system, or a dataset that already exists. The output is usually a dataset that dashboards, lenses and Einstein Discovery can read.

These are the jobs covered in the next parts:

- Join or look up data from two sources.
- Add calculated fields, date ranges and labels.
- Group rows and bring the total back to each row.
- Compare a row with the row before it.
- Keep a dated history of your data.
- Flatten a hierarchy for row-level security.
- Look up several values at once.
- Score rows with a prediction.

You could do some of this in a dashboard. Use the recipe when several dashboards need the result. Then the rule lives in one place, and a change reaches every chart after the next run.
