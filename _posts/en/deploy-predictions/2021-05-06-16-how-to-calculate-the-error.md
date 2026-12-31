---
title: "Calculate the prediction error with Compare Tables"
nav: "Chart the error"
description: "Subtract the prediction from the real value in Compare Tables and plot the error. A cone shape is normal, but a wide cloud needs a closer look."
lang: en
section: deploy-predictions
number: 16
slug: how-to-calculate-the-error
icon: calculator
permalink: /en/deploy-predictions/how-to-calculate-the-error/
video: "rrJG90wzjqw"
start: 840
end: 968
moments:
  - at: 840
    label: "Open Compare Tables"
  - at: 854
    label: "Add a formula: A minus B"
  - at: 884
    label: "Hide the prediction column"
  - at: 896
    label: "Read the zero line"
  - at: 922
    label: "Why a cone is fine"
  - at: 952
    label: "Large quantities need work"
questions:
  - q: "What is a residual?"
    a: "The real value minus the predicted value. A positive residual means that the model guessed too low, a negative one that it guessed too high."
  - q: "Almost all residuals for one city are positive. What does that tell you?"
    a: "The model guesses too low for that city every time, so it misses something about it. Look for a missing column, or consider a separate model."
snippets:
  - title: "Error per record in SAQL"
    lang: saql
    code: |
      q = load "DailySales_Scored";
      q = group q by 'Name';
      q = foreach q generate 'Name' as 'Name',
          avg('Daily_Quantity') as 'Actual',
          avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
      q = order q by 'Error' desc;
      q = limit q 2000;
---
The first scatter plot compares two numbers. It is easier to judge one number, the error.

1. In the lens, open **Compare Tables**.
2. Click the plus sign and add a formula column.
3. Enter A minus B, where A is the real average and B is the predicted one. Call it Error.
4. Hide the predicted column, because the chart does not need it.
5. Go back to the scatter plot.

Now the flat line at zero is a perfect prediction. Dots above it sold more than predicted, and dots below it sold less.

Expect a cone: narrow on the left, wider on the right. An error of 20 on a sale of 200 is 10%. The same 10% on a sale of 400 is 40. So larger sales may have larger errors in pieces.

It becomes a problem when the cloud opens much faster than that. In the example this happens with large quantities, so the model needs another round before users rely on it.
