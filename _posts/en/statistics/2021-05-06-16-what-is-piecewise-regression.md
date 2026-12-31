---
title: "Piecewise regression: how the model follows curves"
nav: "Piecewise regression"
description: "Business data is rarely a straight line. See how cutting a column into ten groups follows a curve, and why you should still review every story."
lang: en
section: statistics
number: 16
slug: what-is-piecewise-regression
icon: spline
permalink: /en/statistics/what-is-piecewise-regression/
video: "o2_2j4X1KQI"
start: 1018
end: 1243
moments:
  - at: 1018
    label: "Not everything is a line"
  - at: 1051
    label: "Look close and it seems flat"
  - at: 1078
    label: "Temperature and power use"
  - at: 1118
    label: "One line misses the curve"
  - at: 1130
    label: "Two parts, then ten groups"
  - at: 1174
    label: "Why you must review the story"
questions:
  - q: "How can a linear model describe a curve?"
    a: "Cut the input into ranges and let each range have its own effect. Many short steps or lines together follow the curve closely."
  - q: "Why should a person review a model with good metrics?"
    a: "It may have learned something you did not intend, such as a column filled in after the result. Metrics do not show this, but someone who knows the process will notice."
---
A linear model sounds too simple for real life. The trick is to work in pieces. Stand in a field and the ground looks flat. Cut a curve into short parts and each part is nearly straight.

The example is electricity use against temperature in a house in Chicago. RMSE is the typical error, so lower is better:

- always guess the average: 8.8
- one straight line: 7.45
- two parts, cut at 50 degrees, when the air conditioning starts: 5.37
- ten groups, the way Einstein Discovery does it: 5.40

The two-part version needed someone who knows the house. The ten groups came close with no knowledge at all.

So why read the story yourself? The tool knows maths, and you know the business. If an insight looks strange, there are three options: add data that explains it, remove the column that causes it, or accept that your own idea was wrong. Check, change and run again before you base a decision on it.
