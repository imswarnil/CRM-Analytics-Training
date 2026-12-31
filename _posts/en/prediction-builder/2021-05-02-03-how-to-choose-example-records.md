---
title: "Choose the data Einstein learns from"
description: "Tell Prediction Builder which field holds the answer and which past records to learn from. You need at least 400 records, with 100 of each answer."
lang: en
section: prediction-builder
number: 3
slug: how-to-choose-example-records
nav: "Pick the example records"
icon: history
permalink: /en/prediction-builder/how-to-choose-example-records/
video: "xnCiaQRCIX8"
start: 223
end: 391
moments:
  - at: 227
    label: "The field that holds the answer"
  - at: 259
    label: "Learn from past records"
  - at: 290
    label: "Old invoices and open invoices"
  - at: 331
    label: "Check the data"
  - at: 348
    label: "The minimum number of records"
questions:
  - q: "How many records does a yes or no prediction need?"
    a: "At least 400 past records, with at least 100 yes and 100 no. More records usually give a better result."
  - q: "What is the difference between the example set and the prediction set?"
    a: "The example set has records where the outcome is known, and the model learns from them. The prediction set has the open records that will get a score."
  - q: "Why must open invoices stay out of the example set?"
    a: "Their outcome is not known yet. An unpaid invoice would count as not late, and the model would learn something false."
---
Einstein learns from cases where you already know the end. Tell it two things.

**What is the answer?** The example uses a formula field that is true when an invoice was paid late. If you can put the answer in a report, you can predict it. The builder also lets you describe yes and no with filters, so you do not always need a new field.

**Which records are finished?** An invoice with the status Pending has no answer yet. Every other invoice does. The filter "status is not Pending" gives the records to learn from. The pending ones are those that will get a score.

Then look at the data checker on the right. You need at least:

- 400 past records in total
- 100 with the answer yes
- 100 with the answer no

It also shows how many open records will be scored.

5,000 invoices with only 40 late ones are not enough. Use a wider segment or a longer time.
