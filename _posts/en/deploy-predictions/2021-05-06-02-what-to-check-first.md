---
title: "Checklist before you deploy an Einstein Discovery model"
nav: "Pre-deployment checklist"
description: "Check the row level, outliers, leaking fields and metrics first. Then collect the answers the deployment wizard asks for: object, fields, end state."
lang: en
section: deploy-predictions
number: 2
slug: what-to-check-first
icon: clipboard-check
permalink: /en/deploy-predictions/what-to-check-first/
video: "yS1hQtdjGr4"
start: 221
end: 555
moments:
  - at: 235
    label: "Fields you prepare in the data"
  - at: 309
    label: "What one row stands for"
  - at: 348
    label: "Outliers in deal size"
  - at: 397
    label: "A field that gives the answer away"
  - at: 462
    label: "What the deployment asks for"
  - at: 501
    label: "The end state of a record"
questions:
  - q: "Which mistakes should you rule out before you deploy a model?"
    a: "Wrong row level, fields that are filled in after the result, extreme values, and metrics nobody has checked. All of them are cheaper to fix before users see a score."
  - q: "What information do you need ready for the deployment itself?"
    a: "The object, a field for each model variable, any segments, the fields users can change, and the rule that says when a record is finished."
---
Deployment takes a few minutes. The checks before it decide whether the prediction is any good.

**The data**

- One row must be one thing you predict for. For churn that is one customer, for deals one opportunity.
- Look at extreme values. If most deals are between 100,000 and 1 million, a deal of 3 million is unusual.
- Remove fields that contain the answer, such as a churn reason.
- Compare the metrics of your versions, and choose one.

**The deployment**

- Which object gets the prediction, or none?
- Which field on that object belongs to each column in the model?
- Is there one model, or one per segment?
- Do you want to store the score in a field?
- When is a record finished? A closed opportunity needs no more predictions.

The last answer is easy to forget. It stops useless scoring, and it lets you compare the prediction with the real result later.

Afterwards you watch the prediction in Model Manager.
