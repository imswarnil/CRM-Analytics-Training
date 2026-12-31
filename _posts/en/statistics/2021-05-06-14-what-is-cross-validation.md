---
title: "K-fold cross-validation in Einstein Discovery"
nav: "Cross-validation"
description: "One test split can pick the wrong model by luck. See how cross-validation uses every row for training and testing, and gives an honest error."
lang: en
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: /en/statistics/what-is-cross-validation/
video: "o2_2j4X1KQI"
start: 645
end: 796
moments:
  - at: 649
    label: "Swap training and test data"
  - at: 676
    label: "The weakness of one split"
  - at: 702
    label: "Two halves, two best values"
  - at: 728
    label: "Use the average, then all rows"
  - at: 756
    label: "An honest error estimate"
  - at: 782
    label: "Four folds in Einstein Discovery"
questions:
  - q: "What does k-fold cross-validation do?"
    a: "It cuts the data into k parts. Each part is the test set once while the model learns from the others, and the results are averaged."
  - q: "How many folds does Einstein Discovery use?"
    a: "Four. Each fold holds about 25% of the rows, and the metrics page shows the result for every fold."
  - q: "One fold is much worse than the others. What could that mean?"
    a: "The model is not stable. The data may be too small, or one group of rows may be very different from the rest."
links:
  - title: "Einstein Discovery: how good is my model really?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
The best lambda on the first test was 0.844. Now swap the two halves: train on the old test points and test on the old training points. A different lambda wins. So with a single split, your best model depends on luck.

Cross-validation solves this:

1. Cut the data into equal parts.
2. Keep one part for testing and train on the others.
3. Repeat until each part has been the test once.
4. Take the setting with the best average.
5. Build the final model on all rows.

No rows are wasted, because every one is used for training in the end.

You also get a more honest error. Measured on the rows it learned from, the final model has a mean squared error of 1.58. Measured on held-out rows it is 2.68. The second number is the one to tell your users.

The example uses two parts. Einstein Discovery uses four. This lowers the risk of overfitting a lot, but it cannot help if a column already contains the answer.
