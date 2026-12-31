---
title: "Compare model versions before you deploy"
nav: "Compare before deploying"
description: "Change one setting, run again, and put two versions side by side. Look at R², MAE and the insights that changed before you decide what to deploy."
lang: en
section: deploy-predictions
number: 5
slug: how-to-compare-versions
icon: git-compare-arrows
permalink: /en/deploy-predictions/how-to-compare-versions/
video: "yS1hQtdjGr4"
start: 1146
end: 1442
moments:
  - at: 1158
    label: "Alerts and correlations in settings"
  - at: 1184
    label: "Version history"
  - at: 1197
    label: "Pick an algorithm or let it choose"
  - at: 1250
    label: "Test: the model without city"
  - at: 1313
    label: "Two models side by side"
  - at: 1376
    label: "Which insights changed"
questions:
  - q: "Two versions of a model use different rows. What must you keep in mind when you compare them?"
    a: "The metrics are measured on different data, so a better number may only mean easier rows. Compare how each version does on the records you will really score."
  - q: "How do you decide that a model is ready to deploy?"
    a: "The quality is good enough for the decision it supports, the main reasons make sense to the business, and the last few changes brought no real gain."
---
Do not deploy the first version. Try a few changes and compare.

The settings show the alerts: outliers, a very strong predictor, possible duplicates. You can also pick another algorithm there, or let the tool choose the best one. Each change creates a new version, and the version history brings you back to an old one.

For a test, take out city, as the alert suggests. R² falls to about 0.32, so the model has lost a lot. City should stay.

There are two ways to compare:

- **Models.** See R², MAE and other metrics of two versions side by side. A higher R² and a lower MAE are better.
- **Insights.** See which charts changed. This is useful after a small change, such as removing the rows without a promotion.

While you change columns, you can also recalculate the correlations without a full run. That gives a quick first idea.

Buttons have moved since the video, but the work is the same: change, run, compare.
