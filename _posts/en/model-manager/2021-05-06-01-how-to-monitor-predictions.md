---
title: "Model Manager: monitor deployed predictions"
nav: "Monitor predictions"
description: "Model Manager lists every deployed Einstein Discovery prediction, its active models, how many scores it has made and any warnings about the data."
lang: en
section: model-manager
number: 1
slug: how-to-monitor-predictions
icon: activity
permalink: /en/model-manager/how-to-monitor-predictions/
video: "CMAFDfxLQLc"
start: 3
end: 130
moments:
  - at: 3
    label: "Why predictions need watching"
  - at: 27
    label: "Predictions and the models under them"
  - at: 52
    label: "Warnings about the data"
  - at: 66
    label: "The accuracy template"
questions:
  - q: "What is the difference between a model and a prediction definition?"
    a: "A model is the trained result of one analysis. A prediction definition is the deployed container that Salesforce calls, and it can hold several models, each for its own segment of records."
  - q: "Why can a model get worse after go-live when nobody changed it?"
    a: "The business moves on: new products, prices or customer types appear that were not in the training data. This is called drift, and you fix it by retraining on recent data."
links:
  - title: "Trailhead: Deploy a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
  - title: "Managing Einstein Discovery models in the wild"
    url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
Deploying a prediction is not the end of the job. Somebody has to check that it still gives good answers, and Model Manager is the place for that. Open Analytics Studio and look near the bottom of the left menu.

The list shows each deployed prediction and the models inside it. Three things are worth a regular look:

- **Active models.** One prediction can use one model or several.
- **Total predictions.** This counts scoring runs, not records. A record scored three times counts three times.
- **Warnings.** They point to missing columns, or to values the model never saw in training.

Many problems can be fixed here by editing the settings, so you do not have to deploy again.

You can also create an accuracy dashboard from a template. It compares what was predicted with what really happened, once a record is finished. If accuracy falls below what you need, go back to the data and the model.
