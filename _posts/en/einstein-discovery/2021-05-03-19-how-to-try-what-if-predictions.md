---
title: "What-if predictions, model metrics and alerts"
nav: "What-if and model quality"
description: "Test a passenger with a what-if prediction, look at the metrics page, and decide what to do when the tool says two fields are almost the same."
lang: en
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: /en/einstein-discovery/how-to-try-what-if-predictions/
video: "ihmdSFf7-6Y"
start: 1014
end: 1249
moments:
  - at: 1014
    label: "Try one passenger"
  - at: 1041
    label: "Prediction and improvement"
  - at: 1066
    label: "The metrics page"
  - at: 1117
    label: "Coefficients and threshold"
  - at: 1173
    label: "Class and fare look the same"
  - at: 1224
    label: "Test both versions"
questions:
  - q: "What is a what-if analysis in Einstein Discovery?"
    a: "You enter values for an imagined record and see the predicted outcome, the reasons and possible improvements. It is a quick way to check whether the model makes sense."
  - q: "Two input fields are highly related. How do you decide which one to keep?"
    a: "Ask the business whether they really always move together. Then build one model with each version and compare the quality. Keep the one that is easier to explain if the results are close."
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Before you trust the model, test it in three ways.

**1. Try one case.** On the predictions page, enter a passenger: 28 years old, second class, no relatives on board. The model expects this person to die and shows what would change that, such as a different fare.

**2. Look at the quality.** Because the outcome is yes or no, you see AUC, a confusion matrix and a threshold that you can move. A sample of rows shows predicted and real results side by side. Decide with the metrics for the full data.

**3. Read the recommended updates.** Here the tool says that class and fare are nearly the same. Is that always true? Maybe some first class tickets were sold at a discount. The data alone cannot tell you, but the people who sold the tickets could.

If nobody knows, build a version without one of the fields and compare. Do not remove a field only because a message suggests it.
