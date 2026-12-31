---
title: Checklist before you deploy an Einstein Discovery model
nav: Pre-deployment checklist
description: 'What the deployment wizard asks for: a name, a target, field mapping, segments and the end state of a record. Then watch it in Model Manager.'
lang: en
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/en/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: What the deployment asks for
- at: 482
  label: Models and field mapping
- at: 501
  label: The end state of a record
- at: 532
  label: Watch it in Model Manager
questions:
- q: What information do you need ready for the deployment itself?
  a: The object, a field for each model variable, any segments, the fields users can change, and the rule that says when a record is finished.
- q: What can you do in Model Manager after deployment?
  a: See usage and statistics, edit the models under a prediction, create the accuracy template and score records in bulk.
---
Deployment is the last and shortest step. Collect your answers before you open the wizard, and check the data and the model metrics first.

- What is the prediction called?
- Does it go to a Salesforce object, or is it used outside one, in a dataflow or by API?
- Which models does it use?
- Which field on the object belongs to each column in the model?
- Is there one model, or one per segment, such as one per region?
- Do you want to store the score in a field?
- When is a record finished? A closed opportunity needs no more predictions.

The last answer is easy to forget. It stops useless scoring, and it lets you compare the prediction with the real result later.

Afterwards you watch the prediction in Model Manager. There you see usage, edit the models, check accuracy and score records in bulk.
