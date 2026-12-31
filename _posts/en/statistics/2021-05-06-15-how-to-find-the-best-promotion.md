---
title: "Predict a campaign and find the best promotion"
nav: "Predict and improve"
description: "Enter a scenario, check the prediction bar by bar, and let Einstein Discovery compare promotions. Also learn why you can ignore the baseline bar."
lang: en
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: /en/statistics/how-to-find-the-best-promotion/
video: "o2_2j4X1KQI"
start: 796
end: 1018
moments:
  - at: 796
    label: "Enter a scenario"
  - at: 825
    label: "The prediction and its reasons"
  - at: 891
    label: "Check it with what you know"
  - at: 903
    label: "Which promotion is better?"
  - at: 941
    label: "What the baseline bar is"
  - at: 973
    label: "Salary at age zero"
questions:
  - q: "What is an actionable variable?"
    a: "A column that people can change, such as promotion or discount. The model tests its other values and suggests the best one. A column such as city can explain a result, but nobody can change it."
  - q: "What is the intercept of a regression model?"
    a: "The value it gives when every input is zero. It is often outside the real data, so it has no business meaning by itself."
---
Open **predictions and improvements** and describe a campaign: May, San Francisco, scarves, a mail-in rebate, 10% off. The answer is about 806 units.

Nobody trusts a number without a reason, so go through the bars. Mail-in rebates in San Francisco cost about 294 units. May is a weak month there. Scarves sell well in that city, and the city is strong in general. Each point fits what you saw earlier in the story, so the prediction is believable.

Now say which columns you can change. Pick promotion, and the tool compares the options:

- mail-in: about 806
- display: about 1,765
- coupon: about 1,780

These are estimates from past data. Test the change on a small campaign first.

One bar is called **baseline**. It is the starting value of the formula, not the average. Fit a line to age and salary and it may say that a newborn earns 23,697 dollars. That is far outside the data and means nothing. Skip this bar.
