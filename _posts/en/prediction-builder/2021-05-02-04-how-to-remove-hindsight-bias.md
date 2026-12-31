---
title: "Remove fields that cause bias in a prediction"
description: "Keep most fields, but remove those filled in only after the result is known. A late fee field would make the model look perfect and be useless."
lang: en
section: prediction-builder
number: 4
slug: how-to-remove-hindsight-bias
nav: "Fields and hindsight bias"
icon: scale
permalink: /en/prediction-builder/how-to-remove-hindsight-bias/
video: "xnCiaQRCIX8"
start: 391
end: 489
moments:
  - at: 395
    label: "All fields are used at the start"
  - at: 414
    label: "When to remove a field"
  - at: 424
    label: "Personal data and unwanted bias"
  - at: 441
    label: "The late fee example"
questions:
  - q: "What is hindsight bias in a prediction?"
    a: "The model uses a field that is filled in only after the outcome is known. It looks very accurate on old records but fails on new ones, where that field is still empty."
  - q: "How do you spot a field that gives away the answer?"
    a: "The quality is too good to be true, or one field has far more impact than the rest. Ask when that field gets its value: before the outcome or after it."
  - q: "Is it enough to remove a sensitive field such as age?"
    a: "No. Another field can stand in for it, for example a postal code for income or origin. Check related fields too, and look at the results for each group."
links:
  - title: "Trailhead: Detect and Prevent Bias in Models"
    url: https://trailhead.salesforce.com/content/learn/modules/ethical-model-development-in-einstein-discovery-quick-look/use-einstein-discovery-to-detect-and-prevent-bias-in-models
---
At first, every field on the object is selected. That is a good start, because you often do not know which field matters. Remove a field only when you have a reason. There are two main ones.

**Unfair or private information.** Take out personal data and fields that could treat a group of people unfairly.

**Information from the future.** This one is easy to miss. The invoice object has a late fee field. A fee is added only after a payment is late. So in old records, "has a late fee" always means "was late". The model would find this at once and look almost perfect. But a new invoice never has a late fee yet, so the score would be worth nothing.

For each field, ask one question: is this value already there at the moment I want the prediction? If not, take it out.

Common examples are a closed reason, a payment date, a cancellation note, or a final amount that someone fills in at the end.
