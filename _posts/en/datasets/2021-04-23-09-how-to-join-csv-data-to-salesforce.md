---
title: "Join CSV data to Salesforce data in a recipe"
nav: "Add CSV data to a dataset"
description: "Combine an uploaded CSV with your opportunity dataset in a new recipe, keep one row per opportunity, and write the result to a new dataset."
lang: en
section: datasets
number: 9
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: /en/datasets/how-to-join-csv-data-to-salesforce/
video: "-0mp2mUjyVI"
start: 2335
end: 2573
moments:
  - at: 2335
    label: "Two datasets, one goal"
  - at: 2368
    label: "New recipe or reuse one"
  - at: 2413
    label: "Select both datasets"
  - at: 2501
    label: "Keep Salesforce on the left"
  - at: 2529
    label: "Add the output"
questions:
  - q: "How do you combine an outside file with Salesforce data?"
    a: "Upload or connect the file, then join it to the Salesforce data in a recipe on a shared key, with the Salesforce data on the left. An ID is a safer key than a name."
  - q: "After joining a CSV, some rows have no outside amount. What do you check?"
    a: "Look for keys that do not match exactly: extra spaces, different capital letters, changed names or 15 and 18 character IDs. Clean the key in the recipe before the join."
---
You have opportunities from Salesforce and invoice amounts from a CSV file. A short recipe brings them together.

1. Create a recipe and select both datasets as input.
2. Put the opportunity dataset on the left, so every opportunity stays exactly once.
3. Join the CSV data with a lookup on the field both sides share.
4. Apply, add an output node and give the new dataset a clear name.
5. Save and run.

The result holds the Salesforce amount and the outside amount in one row, ready to compare.

You do not always need a new recipe. An existing one could take the CSV as one more input, and fewer recipes means less to schedule and repair.

Two habits save trouble here. Name datasets so that people can tell them apart; several with almost the same label make it easy to pick the wrong one. And check the key: names change and repeat, so ask the other system for the Salesforce ID if it can store one.
