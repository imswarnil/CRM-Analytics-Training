---
title: "What is R squared? A simple explanation"
nav: "R² explained"
description: "R² tells you how much smaller the prediction error gets when you use a column. See it with five points, squared errors and one simple formula."
lang: en
section: statistics
number: 3
slug: what-is-r-squared
icon: square-sigma
permalink: /en/statistics/what-is-r-squared/
video: "HqbInfF2-18"
start: 371
end: 537
moments:
  - at: 371
    label: "City explains 35.3%"
  - at: 395
    label: "Five points on a chart"
  - at: 408
    label: "Guess with the average"
  - at: 439
    label: "Why errors are squared"
  - at: 491
    label: "Guess again with x"
  - at: 519
    label: "40% less error is the R²"
questions:
  - q: "How would you explain R² to a business user?"
    a: "If you guess the average every time, you make a certain amount of error. R² is the share of that error, measured in squares, that disappears when you use the model."
  - q: "Why are errors squared before they are added?"
    a: "Errors above and below the average cancel out, so their plain sum is zero. Squares are always positive, and they give more weight to big misses."
snippets:
  - title: "The calculation from the example"
    lang: text
    code: |
      R2 = 1 - (squared error with the model / squared error with the average)
      R2 = 1 - (7.93 / 13.24)
      R2 = 0.40
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
The first chart gives city a value of 35.3%. That number is its R².

Here is the idea with five points. First, ignore x and guess the average of y for every point. Some guesses are too high and some too low. If you add the errors they cancel out, so you square them first. The total is 13.24.

Now draw a line that uses x. The squares get smaller and their total is 7.93. That is about 60% of the first total, so 40% of the error is gone. R² is 0.40.

So R² compares two guesses: one that knows nothing, and one that uses the column. At 0 the column does not help. At 1 there is no error left.

Einstein Discovery works this out for each column and shows the strongest first. That is why city opens the story.

One thing to remember: R² measures how much the column helps the prediction. It does not say that the column is the cause.
