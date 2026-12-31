---
title: "Add predictions to a dataset with a dataflow"
nav: "Score a dataset"
description: "Load the dataset, add the prediction node, register the result, and run it. Today a recipe can do the same and also add reasons and improvements."
lang: en
section: deploy-predictions
number: 14
slug: how-to-score-a-dataset
icon: table-properties
permalink: /en/deploy-predictions/how-to-score-a-dataset/
video: "rrJG90wzjqw"
start: 326
end: 575
moments:
  - at: 326
    label: "A dataflow only for scoring"
  - at: 369
    label: "Load the dataset, add the node"
  - at: 413
    label: "Prediction and new column"
  - at: 453
    label: "Use live data, not training data"
  - at: 467
    label: "Register the scored dataset"
  - at: 547
    label: "Saved is not the same as run"
questions:
  - q: "What does a recipe add to a dataset that a dataflow does not, when both use a prediction?"
    a: "Both add the prediction itself. A recipe can also add the top reasons and the suggested improvements as columns."
  - q: "Why should you not score the dataset that the model was trained on?"
    a: "Those results are already known, and the dataset may be refreshed only once a month. Users need scores for open records from current data."
links:
  - title: "Create intelligent applications with the Predict node in recipes"
    url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
The dataflow has three nodes.

1. **Load.** An edgemart node reads a dataset that already exists.
2. **Predict.** The prediction node takes that data, uses the prediction without an object, and writes the result to a new column, such as predicted_dailyQTY.
3. **Register.** The last node saves a new dataset, for example DailySales_Scored.

Update the dataflow and then run it. In the video the presenter waits for a result that never comes, because he had only saved it. Check the job in the monitor.

Choose the right input too. The demo loads the training data to keep things short. In real life you load the live dataset behind your dashboards, and run the job as often as that data changes.

A dataflow returns only the prediction. For a new project, use a recipe with its **Discovery Predict** node. It can also store the top reasons and improvements, so a dashboard can say why a deal has a low score.
