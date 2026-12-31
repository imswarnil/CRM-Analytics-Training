---
title: "Why did more women survive? Explain a group's average"
nav: "Explain one group"
description: "Open one group and see what makes its average higher: the group itself, combinations with other factors, small effects and an unexplained part."
lang: en
section: einstein-discovery
number: 18
slug: how-to-explain-a-group-average
icon: chart-column-stacked
permalink: /en/einstein-discovery/how-to-explain-a-group-average/
video: "ihmdSFf7-6Y"
start: 768
end: 1014
moments:
  - at: 768
    label: "Open the female group"
  - at: 787
    label: "Ask why it does better"
  - at: 819
    label: "From 39% to 74%"
  - at: 876
    label: "What each factor adds"
  - at: 930
    label: "Factors that pull it down"
  - at: 944
    label: "Small and unexplained parts"
questions:
  - q: "In a \"why it happened\" chart, which numbers are real and which come from the model?"
    a: "The overall average and the group's average are counted from the data. The bars between them are the model's estimate of what each factor adds."
  - q: "Should you try to remove the unexplained part completely?"
    a: "No. Some of every result is chance or was not recorded. A model that explains everything has probably memorized the training data. A large part can mean that a useful field is missing."
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Women survived at a rate of 74%, while the average for all passengers was 39%. Click the female bar and ask why it does better. The chart walks from the first number to the second.

- Both ends are facts, counted from the rows.
- The steps between them come from the model.
- Being female adds the most, about 27 points.
- Some combinations take points away. Third class lowers the result, even for women.
- One bar is **unexplained**.

That last bar worries beginners, but it is honest. The model says that it found no reason for this part. A model that has an answer for every detail has often learned the training rows by heart, and it will do badly on new ones.

If you see the bars but no text, zoom out in the browser. The explanations are cut off on small screens.

This view is for the person who builds the model. End users get a short list of reasons on the record.
