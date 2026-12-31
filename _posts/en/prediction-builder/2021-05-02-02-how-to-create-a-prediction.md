---
title: "Create a prediction and choose a segment"
description: "Start a new prediction in Setup, choose the Salesforce object and use a segment to leave out records where the answer is already known."
lang: en
section: prediction-builder
number: 2
slug: how-to-create-a-prediction
nav: "Create one and segment it"
icon: target
permalink: /en/prediction-builder/how-to-create-a-prediction/
video: "xnCiaQRCIX8"
start: 126
end: 223
moments:
  - at: 126
    label: "Open Prediction Builder in Setup"
  - at: 151
    label: "Name it and choose the object"
  - at: 174
    label: "Why use a segment"
  - at: 193
    label: "Leave out the obvious cases"
questions:
  - q: "What is a segment in Einstein Prediction Builder?"
    a: "A filter that decides which records the prediction is about. Records outside the segment are not used for learning and get no score."
  - q: "When would you build two predictions for the same question?"
    a: "When two groups behave very differently, such as new and long-time customers, and each group has enough records to learn from."
---
1. In Setup, open Einstein Prediction Builder.
2. Create a new prediction and give it a clear name. Here it is "Will Pay Late".
3. Choose the object. Standard and custom objects both work, and this one is a custom Invoice object.
4. Decide if you need a segment.

A segment is a filter on the records. There are two good reasons to use one.

**Groups behave differently.** Customers in two states or two countries may pay in very different ways. You can build one prediction for each group.

**The answer is obvious.** Some customers pay automatically, so they are never late. There is nothing to predict for them. If you leave them in, the results look better than they are, because the easy cases are always right. In the example, only invoices with auto pay switched off are included.

Do not cut too small. Each segment needs enough old records to learn from, so start with the whole group unless you have a reason to split it.
