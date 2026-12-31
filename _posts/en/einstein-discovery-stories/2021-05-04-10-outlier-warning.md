---
title: "Outlier warning: should you remove extreme values?"
nav: "Handle an outlier warning"
description: "Most stores sell up to 500 pieces a day, a few rows show 5,000. See where the outlier warning appears and how to decide on a maximum value."
lang: en
section: einstein-discovery-stories
number: 10
slug: outlier-warning
icon: locate
permalink: /en/einstein-discovery-stories/outlier-warning/
video: "N1Z7GYS16Ug"
start: 315
end: 483
moments:
  - at: 315
    label: "Where the alerts are"
  - at: 357
    label: "Look at the spread of values"
  - at: 387
    label: "Focus on normal days"
  - at: 399
    label: "Ask the business first"
  - at: 431
    label: "Compare the model afterwards"
  - at: 471
    label: "How numbers are grouped"
questions:
  - q: "Where do outliers in sales data come from?"
    a: "From typing errors, from special events such as a closing sale, or from a few very large customers. Errors can go, but large customers may need their own model."
  - q: "What do you lose when you filter outliers out of the training data?"
    a: "The model has not learned from such cases, so its predictions for them are unreliable. Write the limit down and tell users which records the model is meant for."
---
Open the settings of the model to see its alerts. For daily quantity there is an outlier warning, and the chart of values explains it. Most rows are between 0 and 500. A few show 3,000, 4,000 or even 5,000.

The model should learn what happens on a normal day. A handful of huge values can pull it in the wrong direction. The tool suggests a maximum of about 2,400.

Do not accept the number at once:

1. Find some of the extreme rows and show them to the business. Was it a mistake, a store closing, a special event?
2. Agree on a maximum and set it in the filter for that column.
3. Run the model again and compare its quality with the version before.

Keep the change only if both answers are good: the business agrees, and the model improves.

On the same screen you can change how a number is split into groups. The default is fine for a start.
