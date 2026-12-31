---
title: "Join two datasets in a recipe with a lookup"
nav: "Look up two datasets"
description: "Load two datasets as input nodes, drag one onto the other and choose Lookup. Learn which side to put on the left, which key to match and what the prefix is for."
lang: en
section: recipes-data-prep
number: 2
slug: lookup-two-datasets
icon: combine
permalink: /en/recipes-data-prep/lookup-two-datasets/
video: "RwAjt3m4uBU"
start: 139
end: 342
moments:
  - at: 139
    label: "Two ways to open a new recipe"
  - at: 190
    label: "Pick the two datasets"
  - at: 243
    label: "Decide which side is on the left"
  - at: 292
    label: "Match the key fields"
  - at: 304
    label: "Prefix and single lookup"
questions:
  - q: "In a recipe lookup, which input should be on the left?"
    a: "The one whose rows you want to keep, because the lookup adds columns to it. Every left row stays, even if nothing matches."
  - q: "Why is matching on a name risky in a join?"
    a: "Names repeat, change and have spelling differences. A record ID is unique and stable, so use it whenever both sides have it."
links:
  - title: "Trailhead: Prepare Your Data"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
You have opportunities with owner and account in one dataset, and amounts from a CSV file in another. A recipe can put them in one row.

1. In Data Manager, create a new recipe and add both datasets as input data. If several have similar names, check the date before you pick.
2. Put the main dataset on the left. Here it is the opportunities.
3. Drag from the second input onto the first and drop it on **Join**.
4. Keep the type **Lookup**.
5. Choose the matching field on each side.
6. Type a prefix, such as "External", for the fields that come from the right. Click Apply.

The exercise matches on opportunity name because the file has no ID. In a real project, ask for the record ID in the file. Two deals with the same name would get the same external amount.

Good dataset names save time here. "Opportunities v2 final" tells the next person nothing.
