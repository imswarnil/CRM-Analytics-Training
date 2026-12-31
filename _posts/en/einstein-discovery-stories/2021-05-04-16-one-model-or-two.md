---
title: "Residual chart: when one model should become two"
nav: "One model or two?"
description: "Plot actual against predicted values. Points near the diagonal are good. If large values spread out, two models under one prediction may work better."
lang: en
section: einstein-discovery-stories
number: 16
slug: one-model-or-two
icon: chart-scatter
permalink: /en/einstein-discovery-stories/one-model-or-two/
video: "N1Z7GYS16Ug"
start: 1710
end: 1848
moments:
  - at: 1710
    label: "A useful residual chart"
  - at: 1724
    label: "Points close to the diagonal"
  - at: 1752
    label: "Large values spread out"
  - at: 1781
    label: "One model below 1,000, one above"
  - at: 1795
    label: "Both under the same prediction"
questions:
  - q: "What does it mean when the points in an actual against predicted chart open like a fan?"
    a: "The errors grow with the size of the value. That can be acceptable if the error stays the same in percent. If not, split the data or add columns that explain the large cases."
  - q: "Which fields can you use to split a prediction into segments?"
    a: "Fields whose value is known when the record is scored, such as region, product line or record type. A field that is filled in only at the end cannot send a new record to the right model."
---
Put the real value on one axis and the prediction on the other. If the model were perfect, all points would sit on a diagonal line. In practice you want a narrow cloud around it.

In the example the points for small sales stay close together. For large sales they spread widely. So one model has to describe two different situations, and it does well in only one.

A possible answer is to split the data:

1. Train one model on the smaller sales, for example below 1,000 pieces.
2. Train another on the larger ones.
3. Deploy both under the same prediction, each with its own filter.

Salesforce then picks the right model for each record, and users notice nothing.

Be careful with the filter. The video splits by daily quantity to keep the idea simple, but for a planned sale you do not know that number yet. In a real project use something you know before, such as the size or type of the store.
