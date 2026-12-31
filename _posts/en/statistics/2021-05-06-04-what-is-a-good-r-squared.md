---
title: "What is a good R squared value in business data?"
nav: "What is a good R²?"
description: "A text column like city can have an R² too, and 19% can be useful. Learn why textbook limits do not fit business data and why bars go by count."
lang: en
section: statistics
number: 4
slug: what-is-a-good-r-squared
icon: gauge
permalink: /en/statistics/what-is-a-good-r-squared/
video: "HqbInfF2-18"
start: 537
end: 647
moments:
  - at: 547
    label: "Turn a city into true and false"
  - at: 561
    label: "Forget the textbook limits"
  - at: 586
    label: "How different values look"
  - at: 611
    label: "Why 19% can still help"
questions:
  - q: "How can a text column be used in a regression?"
    a: "It is turned into flags, one for each value, with 1 for true and 0 for false. This is called one-hot or dummy encoding."
  - q: "Is a model with an R² of 0.25 worth deploying?"
    a: "It can be. Compare it with how decisions are made today. If people guess now, a model that removes a quarter of the squared error is a real gain."
links:
  - title: "Einstein Discovery: how good is my model really?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
City is text, so how can it have an R²? Einstein Discovery turns each city into a true or false flag, stored as 1 or 0. After that the calculation is the same as with numbers.

Many courses teach fixed limits: over 60% is good, under 30% is poor. Forget them for business data. A lab can control its conditions. A shop cannot control the weather, the news or a customer's mood.

The video shows charts with falling values. At 80% the points are close to the line. At 19% you would hardly see a line if nobody drew it. Still, at 19% the column has removed 19% of the squared error, and that can be enough to make better decisions.

When people make the choice, low values are normal. City with 35.3% is a strong result here.

Be more careful at the other end. If one column explains 95% or more, check that it is not another form of the result, such as revenue when you predict quantity.
