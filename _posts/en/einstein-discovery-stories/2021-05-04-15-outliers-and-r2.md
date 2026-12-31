---
title: "Why outliers can make R² look too good"
nav: "R² and outliers"
description: "R² compares your model with simply guessing the average. A few extreme values make that guess very bad, so the score rises without a better model."
lang: en
section: einstein-discovery-stories
number: 15
slug: outliers-and-r2
icon: divide
permalink: /en/einstein-discovery-stories/outliers-and-r2/
video: "N1Z7GYS16Ug"
start: 1442
end: 1698
moments:
  - at: 1455
    label: "MAE in one sentence"
  - at: 1470
    label: "The idea behind R²"
  - at: 1499
    label: "Guess the average, or use the model"
  - at: 1541
    label: "A perfect model gives 1"
  - at: 1568
    label: "When the comparison is unfair"
  - at: 1647
    label: "Outliers are the usual cause"
questions:
  - q: "R² falls after you remove outliers, but MAE falls too. Which version is better?"
    a: "Probably the new one, because its typical error is smaller. The old R² was high partly because the extreme values made the average a very poor guess. Remember that the two versions cover different rows."
  - q: "What does an R² of 0 mean?"
    a: "The model is no better than always predicting the average of the data."
snippets:
  - title: "R² as a formula"
    lang: text
    code: |
      R² = 1 - (squared error of the model / squared error of the average)
      
      Error of the model is 0         -> R² = 1
      Same error as the average       -> R² = 0
---
Suppose you have no model. Your best simple guess for any sale is the average, 335. You would often be wrong, and that error can be measured. The model makes errors too. R² divides the second by the first and takes the result from 1.

A model with almost no error gets close to 1. A model that is as bad as the simple guess gets 0.

Now add a few days with 3,000 or 5,000 pieces. The average guess is terrible for those rows, and errors are squared, so they count a lot. The number you divide by becomes huge. The fraction gets small, and R² goes up. Your model has not improved. It only has a weaker opponent.

So treat a very high R², such as 0.95, as a warning. Look at the outliers and check the MAE as well.

This matters most when you predict a number. In a yes or no model you use other metrics.
