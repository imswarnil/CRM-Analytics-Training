---
title: "Build a snapshot history with an Append node"
nav: "Append and trim history"
description: "Run the recipe once to create the history dataset, then append each new copy to it. Schedule it, and delete old rows before the dataset gets too big."
lang: en
section: recipes
number: 14
slug: how-to-build-a-snapshot-history
icon: layers
permalink: /en/recipes/how-to-build-a-snapshot-history/
video: "ZjndHJc6UHs"
start: 316
end: 625
moments:
  - at: 316
    label: "Run once to create the dataset"
  - at: 372
    label: "Load the history as an input"
  - at: 438
    label: "Append, not join"
  - at: 488
    label: "Match the fields"
  - at: 515
    label: "Schedule the snapshots"
  - at: 570
    label: "Remove old rows"
questions:
  - q: "Why do you append snapshots and not join them?"
    a: "Each snapshot is the same set of records on another date. They belong below each other as new rows. A join would put them side by side as columns."
  - q: "The snapshot recipe ran twice today. What is the effect?"
    a: "Today's rows are in the history twice, so sums for that date are doubled. Remove one copy, and run the recipe by schedule only."
  - q: "How do you keep only one year of history?"
    a: "Run a second recipe on a schedule. It reads the history, filters on the snapshot date and saves the result under the same dataset name."
links:
  - title: "Salesforce Blogger: CRM Analytics Data Platform Best Practices"
    url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
The history dataset cannot be an input until it exists. So you build this in two rounds.

**Round one.** Read the source, add the snapshot date and write to a new dataset. Run it once.

**Round two.** Edit the same recipe:

1. Add the new history dataset as a second input.
2. Connect the two with **Append**, not Join.
3. Check that every field sits under its partner.
4. Leave the output name as it is, so old and new rows are saved together.
5. Save, but do not run. Today is already in there.
6. Schedule it from tomorrow.

With 500 rows on day one and 400 on day two, the history has 900.

Row count is the risk. Filter on the snapshot date from time to time and keep, for example, one year.

Since the video, the Output node has a choice called **Existing Dataset** that can append rows directly. A double run still gives duplicates.
