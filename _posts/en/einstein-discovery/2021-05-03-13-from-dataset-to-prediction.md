---
title: "From dataset to prediction: the parts and their order"
nav: "Datasets to predictions"
description: "Datasets, recipes, stories, models and predictions: see what each part does, how they connect and where you can use the finished prediction."
lang: en
section: einstein-discovery
number: 13
slug: from-dataset-to-prediction
icon: workflow
permalink: /en/einstein-discovery/from-dataset-to-prediction/
video: "8j8znCSR_SU"
start: 1577
end: 1791
moments:
  - at: 1583
    label: "The parts you already know"
  - at: 1621
    label: "Explore the data first"
  - at: 1639
    label: "A story has a model behind it"
  - at: 1658
    label: "Several stories on one dataset"
  - at: 1679
    label: "Deploy under a prediction"
  - at: 1743
    label: "Score a whole dataset"
questions:
  - q: "Can one prediction use more than one model?"
    a: "Yes. You deploy several models under the same prediction and give each one a filter, for example one model per region. Each record is scored by the model that matches it."
  - q: "What does an outside system send and receive when it calls the prediction API?"
    a: "It sends the prediction ID and the input values of the record. It gets back the score and, if it asks for them, the main reasons and suggested improvements."
links:
  - title: "Trailhead: Deploy a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery uses the same parts as the rest of CRM Analytics and adds a few of its own.

1. **Dataset.** Everything starts here. A story cannot read Salesforce objects directly.
2. **Recipe.** Joins data and adds fields such as durations and flags.
3. **Lens.** Look at the data before you go on. How are the values spread?
4. **Story.** The charts and explanations you read. Behind it is a model with quality figures.
5. **Prediction.** The deployed form that other tools can call.

One dataset can have many stories. Filter one for early stages and one for late stages, or make one for each region. You can put them together under one prediction, so users see one score.

The finished prediction can appear on a Lightning page, answer API calls, add a predicted column to a dataset in a recipe, or work inside Tableau.

Do not confuse the story with the prediction. If you improve the story, users see no change until you deploy the new model.
