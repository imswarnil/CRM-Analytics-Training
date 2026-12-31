---
title: "Score many records at once in Model Manager"
nav: "Bulk scoring"
description: "Saving records one by one does not work for thousands. Find the prediction field in Setup, then let Model Manager score all open records."
lang: en
section: deploy-predictions
number: 11
slug: how-to-score-many-records-at-once
icon: layers
permalink: /en/deploy-predictions/how-to-score-many-records-at-once/
video: "yS1hQtdjGr4"
start: 2260
end: 2472
moments:
  - at: 2268
    label: "The new field in Object Manager"
  - at: 2294
    label: "Clean up old prediction fields"
  - at: 2357
    label: "Open the prediction in Model Manager"
  - at: 2395
    label: "Score all, or only open records"
  - at: 2419
    label: "Score a part with a filter"
  - at: 2456
    label: "Use the field in reports"
questions:
  - q: "When do you need to score all records again?"
    a: "After you deploy a new or retrained model. Otherwise old records keep the score of the old model, and a report mixes both."
  - q: "Can you run a prediction on finished records, and why would you?"
    a: "Yes, you can include them in a scoring job. Comparing those scores with the known results shows how well the model works, but remember that the model may have been trained on the same records."
---
The score is a normal custom field. You find it in Setup under Object Manager, in the fields of Daily Sales. The video mentions a limit of three such fields per object, so delete a prediction you do not use before you remove its field. Look up the current limit in Salesforce Help.

A field is written when a record is saved. For thousands of existing records you need a scoring job:

1. Open Model Manager and choose the prediction.
2. Click the option to score data.
3. Choose which records: all of them, only those that have not reached the terminal state, or a part that you filter.
4. Start the job. It runs in the background.

In the example only sales with a quantity below 500 are scored.

When the job is done, the field works like any other. Use it in a report, or bring it into a dataset and compare predicted and real numbers. A user who has 200 open deals can sort by it.
