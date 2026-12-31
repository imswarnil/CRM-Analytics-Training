---
title: "Bucket text values in a recipe"
nav: "Bucket text values"
description: "Turn true and false, or any list of values, into labels people understand. Includes nulls, remaining values and the option to replace the original column."
lang: en
section: recipes
number: 3
slug: how-to-bucket-text-values
icon: tags
permalink: /en/recipes/how-to-bucket-text-values/
video: "RwAjt3m4uBU"
start: 342
end: 616
moments:
  - at: 342
    label: "Add a node or start a branch"
  - at: 391
    label: "Transformations for a text column"
  - at: 466
    label: "Turn true and false into Yes and No"
  - at: 506
    label: "Values that the preview does not show"
  - at: 544
    label: "Nulls and remaining values"
  - at: 569
    label: "Keep or replace the original column"
questions:
  - q: "A value is missing from the list when you build a bucket. Is it missing from the data?"
    a: "Not always. The list comes from a preview sample, so a rare value may not appear. Type it in yourself and the recipe will use it on the full data."
  - q: "What happens to values you did not put in any bucket?"
    a: "If you do not turn on the option for remaining values, those rows keep their original value in the new field. Turn it on to give them a label such as Other."
---
Raw values are often not what a user wants to read. A bucket maps each value to a label.

Click the plus sign after the join and add a **Transform** node. A node placed on the line changes everything after it. A branch is a separate path, so the other path stays as it was.

1. Select the text column in the preview. The toolbar shows what you can do with text.
2. Click **Bucket**. Map "true" to "Yes" and "false" to "No".
3. Give nulls a label, such as "N/A".
4. Give the remaining values a label, such as "Other".
5. Choose whether to keep the original column, then name the new field.

The new column appears at the far right of the preview, not beside the original.

The values on screen come from a sample. If you know a value exists but cannot see it, type it. For the final dataset, drop columns nobody needs, so users never see two similar fields.
