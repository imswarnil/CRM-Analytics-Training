---
title: "R² and MAE: is this sales model good enough?"
nav: "Judge R² and MAE"
description: "An average error of 129 can be fine for one store and useless for another. Read R², MAE and the row samples, then set a maximum for the next version."
lang: en
section: stories
number: 14
slug: is-this-model-good-enough
icon: gauge
permalink: /en/stories/is-this-model-good-enough/
video: "N1Z7GYS16Ug"
start: 1042
end: 1395
moments:
  - at: 1058
    label: "R² as a first check"
  - at: 1126
    label: "MAE: 129 pieces up or down"
  - at: 1199
    label: "Good for big stores, bad for small"
  - at: 1236
    label: "Four runs with similar results"
  - at: 1291
    label: "Predicted against actual rows"
  - at: 1317
    label: "Set a maximum of 1,100"
questions:
  - q: "A model has an MAE of 129. Is that good?"
    a: "You cannot say without the usual size of the outcome. It is about 10% for a store that sells 1,300 pieces and more than 100% for a store that sells 100."
  - q: "Why do you look at single rows if you already have the metrics?"
    a: "Metrics are averages over all rows. Single rows show where the model fails, for example always for one city or for very large values."
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
  - title: "How do I assess the quality of my model?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
The first version has an R² of about 0.76. That looks good, but one number is not enough.

**MAE** is the mean absolute error: how far a prediction is from the real value on average. Here it is 129 pieces. Compare it with the size of your numbers. Most stores sell between 0 and 600 a day, so this is an error of 20% or more. For a store that sells 1,300, it may be acceptable. For a store that sells 100, the prediction is useless.

**Cross-validation** repeats the training four times on different parts of the data. The results are close, so the model does not depend on a lucky split.

**Prediction examination** shows a sample of rows. One has a real value of 206 and a prediction of 353. Click through a few and look for a pattern.

This model needs work. The first idea is to set a maximum of 1,100 for daily quantity and run it again. You will see the result a little later.
