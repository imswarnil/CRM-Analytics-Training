---
title: "Recipe output: dataset, CSV or another system"
nav: "Output options"
description: "An output node can write a dataset, a CSV file or rows for another system. See what each is for and why the CSV does not simply download."
lang: en
section: recipes
number: 13
slug: where-a-recipe-can-send-data
icon: share
permalink: /en/recipes/where-a-recipe-can-send-data/
video: "ZjndHJc6UHs"
start: 211
end: 316
moments:
  - at: 211
    label: "Three kinds of output"
  - at: 233
    label: "When to send data outside"
  - at: 257
    label: "What happens to a CSV output"
  - at: 289
    label: "The user who may download it"
questions:
  - q: "How does someone get the file after a recipe writes to CSV?"
    a: "The files are stored in Salesforce. The user you named in the output node downloads them through the public API, for example with a developer tool."
  - q: "Can one recipe write more than one result?"
    a: "Yes. Branch the recipe and give each branch its own output node. This loads the source once, which is cheaper than two recipes that read the same data."
---
The Output node decides where the result goes.

- **Dataset.** The normal choice, for dashboards and lenses.
- **Output connection.** Sends the rows to another system. The video names Snowflake and Amazon S3. There are more now, such as Azure Data Lake and Salesforce itself.
- **CSV.** Writes the rows to one or more files.

The CSV option surprises people, because no file lands on your computer. Salesforce stores the result, and you collect it through the API. In the node you choose:

1. The user who may download the files.
2. Whether the file has a header row.
3. How to split a large result into several files.

If it is split, you download each part and put them together yourself.

So CSV output suits a developer or a scheduled script. For a small file now and then, exporting from a lens is easier. If the data goes to the same system every night, use an output connection and leave files out of it.
