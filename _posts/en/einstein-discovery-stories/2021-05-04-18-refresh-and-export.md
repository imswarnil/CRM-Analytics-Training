---
title: "After the first model: refresh, R code and own models"
nav: "Refresh and export"
description: "What happens when the dataset changes, how to take the model code to R, and how data scientists can bring their own model into Salesforce."
lang: en
section: einstein-discovery-stories
number: 18
slug: refresh-and-export
icon: refresh-cw
permalink: /en/einstein-discovery-stories/refresh-and-export/
video: "N1Z7GYS16Ug"
start: 2087
end: 2198
moments:
  - at: 2087
    label: "The dataset has changed"
  - at: 2115
    label: "Practise with data you know"
  - at: 2141
    label: "Yes or no models are harder"
  - at: 2157
    label: "Copy the R code"
  - at: 2170
    label: "Bring your own model"
questions:
  - q: "Can you use a model in Salesforce that was trained in Python?"
    a: "Yes. A model built with a supported tool, such as TensorFlow or scikit-learn, can be uploaded in Model Manager and deployed. Check the supported versions first."
  - q: "The dataset gets new rows every day. Does the model learn from them by itself?"
    a: "Not just because the dataset changed. The model keeps what it learned until it is trained again, either by you or by a scheduled refresh in Model Manager."
links:
  - title: "Trailhead: Deploy a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
A model is a picture of the data on the day you trained it. When you open it a week later, a message may tell you that the dataset has changed. Refresh it, and compare the metrics as with any new version.

For a deployed model, you can also set up automatic refreshes in Model Manager.

Two options are useful if you work with data scientists:

- **Copy the model code.** The screen in the video offers R code. A colleague can run it elsewhere and check the result.
- **Use their model.** In 2021 this was a beta. Today you can upload a model built with TensorFlow or scikit-learn and deploy it like one of your own.

The best next step is practice. Take a dataset from your own work and spend most of your time on the charts that explain why a group is better or worse. If your outcome is yes or no, plan extra time, because you must also choose a threshold.
