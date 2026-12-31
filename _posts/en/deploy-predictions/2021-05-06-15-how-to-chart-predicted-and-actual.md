---
title: "Chart predicted against actual values in a lens"
nav: "Predicted vs actual chart"
description: "Explore the scored dataset: list the top items for one city, then build a scatter plot with one dot per record to see where the model is wrong."
lang: en
section: deploy-predictions
number: 15
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: /en/deploy-predictions/how-to-chart-predicted-and-actual/
video: "rrJG90wzjqw"
start: 575
end: 840
moments:
  - at: 575
    label: "What you can do with scores"
  - at: 638
    label: "Two averages: real and predicted"
  - at: 671
    label: "Top items in Boston"
  - at: 740
    label: "Group by single records"
  - at: 780
    label: "Change to a scatter plot"
  - at: 824
    label: "Where the dots spread out"
questions:
  - q: "How do you build an actual against predicted chart in CRM Analytics?"
    a: "Open the scored dataset in a lens, add the average of the real value and of the predicted value, group by the record ID or name, and choose a scatter plot."
  - q: "Why group by record in this chart and not by city?"
    a: "A city average hides the errors, because values that are too high and too low cancel each other. One dot per record shows them."
---
The scored dataset has two numbers for each record, the real quantity and the predicted one. Open it in a lens.

**A list for planning.** Filter to Boston, group by item and sort by the average predicted quantity. You see what should sell best. The demo has only old records. With planned records for August in the data, this list would help a manager order the right stock.

**A chart for checking.**

1. Add the average of the real quantity and of the predicted quantity.
2. Group by the record name, so each record is one dot.
3. Change to a scatter plot. Turn off the legend and make the dots smaller.

Good predictions lie near the diagonal, where both numbers are equal. Here the dots spread out in several places, mostly for large quantities. Some very large sales have a prediction of only about 500.

The model page has a similar chart, but you can filter your own version by city or month to find the weak spot.
