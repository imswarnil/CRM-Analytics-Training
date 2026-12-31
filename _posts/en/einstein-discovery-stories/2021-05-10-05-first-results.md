---
title: "Read the first screen of an Einstein Discovery model"
nav: "The first results screen"
description: "What the first results mean: number of rows, average, the correlation of each column, and a city chart with a hint about sales you may be missing."
lang: en
section: einstein-discovery-stories
number: 5
slug: first-results
icon: book-open
permalink: /en/einstein-discovery-stories/first-results/
video: "bUjPTIyI0cA"
start: 17
end: 346
moments:
  - at: 17
    label: "Goal, rows and average"
  - at: 41
    label: "What the correlation number says"
  - at: 117
    label: "Every run is a version"
  - at: 143
    label: "Cities, ordered by row count"
  - at: 195
    label: "Above, below or near average"
  - at: 256
    label: "\"Worsened by\": a hint to follow"
questions:
  - q: "A column has a high correlation with the outcome. What can you conclude?"
    a: "That knowing the column helps you to estimate the outcome. It does not say that the column causes it."
  - q: "What does \"may have been worsened by\" mean next to a good result?"
    a: "The group already does well, but one factor pulls its average down. If that factor can be changed, the group might do even better."
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
The top of the page repeats the basics: the goal, the number of rows and the average daily quantity. Check them first. A wrong row count means a wrong dataset.

Below is a list of the input columns with their correlation. Read it like a guessing game. If someone tells you only the city, you can guess the sales quite well. Month helps a little. Item and discount hardly help at all.

The first chart shows the strongest column, city. The bars are ordered by the number of rows, not by their height. Colored bars differ clearly from the overall average. Gray ones, like New York, are close to it.

The text beside the chart is more useful than the bars. San Francisco sells about 464 more than average, yet the text says that rows with no discount pull it down. Boston has the same kind of note about mail-in.

So the best cities could still sell more. That is often news to the team.
