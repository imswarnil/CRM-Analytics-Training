---
title: "Build a prediction and read its scorecard"
description: "Name the field that stores the score, build the prediction and check the scorecard: its quality and the fields that influence the result most."
lang: en
section: prediction-builder
number: 5
slug: how-to-read-the-scorecard
nav: "Build and read scorecard"
icon: list-checks
permalink: /en/prediction-builder/how-to-read-the-scorecard/
video: "xnCiaQRCIX8"
start: 489
end: 653
moments:
  - at: 489
    label: "The field that stores the score"
  - at: 511
    label: "What the number means"
  - at: 529
    label: "Review and build"
  - at: 575
    label: "Open the scorecard"
  - at: 612
    label: "Which fields matter most"
questions:
  - q: "What does a score of 80 mean on a yes or no prediction?"
    a: "The model sees an 80 percent chance that the answer is yes. It is a probability, not a promise, so some records with a high score will still turn out as no."
  - q: "The prediction quality is close to 100. Is that good?"
    a: "Be suspicious. It often means a field gives away the answer. Look at the strongest predictors and remove any that get their value after the outcome."
---
The last step in the setup asks for a field label. Einstein creates a new custom field on the object and writes the score there. For a yes or no question, the score is a number from 0 to 100: the chance that the answer is yes.

Check the overview page, then build. Learning takes from a few minutes to a few hours, depending on how much data you have. Nothing is scored yet.

The scorecard answers two questions:

1. **How good is it?** A dial shows the expected quality. Too low means the data does not explain the result well. Extremely high often means that a field gives away the answer.
2. **What did it learn?** The predictors tab lists the fields with the most influence. In the example, customers who paid late before are likely to do it again, and paying by credit card is linked to late payment more than bank transfer.

Show the predictors to someone who knows the business before you switch it on.
