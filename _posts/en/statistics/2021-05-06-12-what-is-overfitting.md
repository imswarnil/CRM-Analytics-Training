---
title: "What is overfitting? How to see it in a model"
nav: "Overfitting"
description: "A model that hits every training point can fail on new data. Learn the two signs of overfitting: a big test error and coefficients that are too large."
lang: en
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: /en/statistics/what-is-overfitting/
video: "o2_2j4X1KQI"
start: 389
end: 531
moments:
  - at: 389
    label: "Ten points to learn from"
  - at: 406
    label: "Split into training and test"
  - at: 421
    label: "A line that hits every point"
  - at: 459
    label: "Zero error, then 235"
  - at: 473
    label: "Coefficients that are too big"
questions:
  - q: "How do you notice that a model is overfitted?"
    a: "It does very well on training data and clearly worse on data it has not seen. Very large coefficients that cancel each other are another sign."
  - q: "How can you reduce overfitting?"
    a: "Use more rows, remove weak columns, use a simpler model, or add a penalty for large coefficients. Check each change on data the model has not seen."
links:
  - title: "Einstein Discovery: how good is my model really?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Take ten points with a clear trend. Use five to build a model and keep five to test it.

If you allow the model enough freedom, it draws a curve through every training point. The training error is zero, which looks great. On the other five points the squared error is 235. The curve learned the exact points by heart and missed the trend. That is overfitting.

There are two signs:

1. **A big gap between training and test error.** Always judge a model on data it did not learn from.
2. **Very large coefficients.** The results here lie between about -7.5 and +5, but the coefficients go from -39 to +19. The model adds big numbers and takes them away again to hit each point.

The second sign is useful. If large coefficients come with overfitting, you can punish the model for making them large. That is the idea behind ridge regression.

A quick check in daily work: if a model looks almost perfect, be suspicious first and pleased later.
