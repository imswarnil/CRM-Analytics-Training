---
title: "Cumulative capture rate, lift and Gini explained"
nav: "Gini and lift"
description: "Read the cumulative capture chart: how many wins sit in your best scored deals, how to work out lift, and what the Gini coefficient compares."
lang: en
section: advanced-einstein-discovery
number: 9
slug: gini-and-lift
icon: chart-spline
permalink: /en/advanced-einstein-discovery/gini-and-lift/
video: "1vYfxiqKStU"
start: 3
end: 123
moments:
  - at: 12
    label: "Open the model metrics"
  - at: 26
    label: "Read the capture rate chart"
  - at: 40
    label: "From capture rate to lift"
  - at: 66
    label: "80% of the wins from 60% of the deals"
  - at: 92
    label: "The Gini coefficient"
questions:
  - q: "The top 10% of scored leads hold 25% of all wins. What is the lift?"
    a: "2.5, which is 25% divided by 10%. A lead from that group is 2.5 times as likely to win as one picked at random."
  - q: "What does a Gini coefficient of 0 mean?"
    a: "The model ranks records no better than chance. A value of 1 is a perfect ranking, which in real data usually means that a column gives the answer away."
snippets:
  - title: "Lift and capture rate"
    lang: text
    code: |
      capture rate = wins in the top group / all wins
      lift         = capture rate / share of records in the group

      Example: 0.25 / 0.10 = 2.5
links:
  - title: "Einstein Discovery: how good is my model really?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
When several stories make sense, let the numbers choose. Open the menu at the top right of the story and select the model metrics.

The first chart is the cumulative capture rate. Imagine all deals sorted by score, best first. The chart shows what share of the real wins you have found after each step.

- The best 10% of deals hold 25% of the wins. Divide 25 by 10 and you get a **lift** of 2.5.
- The best 60% hold almost 80% of the wins.

That second line is easy to explain to a sales manager: skip the weakest 40% of deals and you lose about a fifth of the wins.

The **Gini coefficient** turns the chart into one number. It measures where the model sits between random order and a perfect order. A useful model falls between 0 and 1, and higher is better.

Gini only judges the order of the records. It does not say which score should count as a yes. For that you need a threshold.
