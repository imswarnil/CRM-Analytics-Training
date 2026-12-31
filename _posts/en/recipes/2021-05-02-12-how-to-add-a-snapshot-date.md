---
title: "Plan a data snapshot and add a date stamp"
nav: "Snapshot date"
description: "Choose between the snapshot template app and your own recipe, then stamp every row with the run date so you can tell the copies apart."
lang: en
section: recipes
number: 12
slug: how-to-add-a-snapshot-date
icon: camera
permalink: /en/recipes/how-to-add-a-snapshot-date/
video: "ZjndHJc6UHs"
start: 12
end: 211
moments:
  - at: 12
    label: "What we build here"
  - at: 28
    label: "The snapshot app template"
  - at: 76
    label: "Load the daily dataset"
  - at: 126
    label: "Run on its own schedule"
  - at: 169
    label: "Add the snapshot date"
questions:
  - q: "When would you build snapshots in a recipe and not use the template app?"
    a: "When you need control: joins, your own filters, extra fields or your own rule for deleting old rows. For a simple history of a few fields, the template is quicker."
  - q: "The source dataset refreshes every hour. How often should the snapshot recipe run?"
    a: "As often as the business needs a point in the trend, often once a day or once a week. It has its own schedule and does not follow the source."
snippets:
  - title: "Snapshot date (output type: date and time)"
    lang: text
    code: |
      now()
---
A dataset shows how things are now. To see how the pipeline looked last month, you must save copies as time passes.

There are two ways. **The template app:** choose Create, then App, and look for the snapshot template. It asks which dataset or object to copy, which fields and how long to keep them, and it gives you a dashboard as well. Try this first.

**Your own recipe:** more work, but you decide everything.

1. Create a recipe that reads the dataset you want to track.
2. Add a Transform node with a custom formula that returns the time of the run, `now()`. Set the output type to date and time.
3. Call the field "Snapshot Date". Each row now carries the day it was copied.

Keep this recipe separate from the one that builds the dataset. The source can refresh ten times a day while you save one copy.

Decide on the frequency before you start. You cannot go back and save a day you missed.
