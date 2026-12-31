---
title: "What is ridge regression? The whack-a-mole example"
nav: "Ridge regression"
description: "Ridge regression pushes coefficients down so weak signals fade. See what lambda does, and what goes wrong when it is too small or too large."
lang: en
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: /en/statistics/what-is-ridge-regression/
video: "o2_2j4X1KQI"
start: 533
end: 645
moments:
  - at: 541
    label: "Strong and weak moles"
  - at: 554
    label: "No hammer: ordinary regression"
  - at: 568
    label: "Hit harder, error falls"
  - at: 592
    label: "Too hard: underfitting"
  - at: 623
    label: "Find the best lambda"
questions:
  - q: "What is lambda in ridge regression?"
    a: "The strength of the penalty on large coefficients. At 0 you have ordinary regression. As it grows, the coefficients shrink towards zero."
  - q: "How does ridge differ from lasso?"
    a: "Ridge makes coefficients smaller but normally keeps every column. Lasso can set some to exactly zero, so it also selects columns."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Think of the arcade game where you hit moles with a hammer. Each column in the model is a mole. A strong mole carries a real signal. A weak one is only noise.

Ordinary regression uses no hammer, so every mole stands up, and the test error in the example is 235. Ridge regression hits them all. The strong ones stay up and the weak ones go down.

The size of the hammer is called **lambda**.

- A small lambda already cuts the error a lot.
- A larger one brings the coefficients down to a normal size.
- A huge one flattens everything. The model then ignores your columns, which is called underfitting.

The best value is somewhere in the middle. Try many values, plot the test error for each, and take the lowest point. In this example it is 0.844.

You do not set lambda in Einstein Discovery. It is chosen for you. You can now also pick another algorithm in the model settings, but regression is still the easiest to explain to users.
