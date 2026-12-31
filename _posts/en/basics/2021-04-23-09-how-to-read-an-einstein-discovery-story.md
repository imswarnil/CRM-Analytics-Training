---
title: "Read an Einstein Discovery story"
description: "Open a finished story, see which factors matter most, try a what-if prediction, and check model quality with R², MAE and RMSE."
lang: en
section: basics
number: 9
slug: how-to-read-an-einstein-discovery-story
nav: "Read a story"
icon: book-open
permalink: /en/basics/how-to-read-an-einstein-discovery-story/
video: "aPwndqsmaGk"
start: 1362
end: 1504
moments:
  - at: 1396
    label: "Find the strongest factor"
  - at: 1442
    label: "Try a what-if prediction"
  - at: 1457
    label: "Check the model quality"
questions:
  - q: "What does R\xB2 tell you about a model?"
    a: "How much of the change in a number the model explains, from 0 to 1. Higher is better, but a value very close to 1 can mean that a field gives the answer away."
  - q: "What is data leakage?"
    a: "Using a field that is filled in only after the result is known, such as a loss reason. The model looks accurate in tests but fails on new records, so leave that field out."
links:
  - title: "Trailhead: Create a model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
A story is built on one dataset and one goal. In the example the goal is to make the daily quantity sold as high as possible.

Read it in this order:

1. Start with the strongest factor. Here the city has a large effect, and the month matters too.
2. Read the recommended updates.
3. Try a what-if prediction. Choose a city, a month and an item, and see the quantity the model expects.
4. Check the quality. R² shows how much of the variation the model explains. MAE and RMSE show how far off the predictions are, in the units of the goal. Cross-validation tests whether the result holds on different parts of the data.
5. Deploy the model when you are happy with it.

This screen is for the person who builds the model, not for the sales team. End users only see the finished prediction. A strong link between a field and the result does not prove that one causes the other.
