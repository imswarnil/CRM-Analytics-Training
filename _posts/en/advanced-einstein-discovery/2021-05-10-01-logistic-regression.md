---
title: "Logistic regression for yes or no predictions"
nav: "Predict yes or no"
description: "Use logistic regression when the result is won or lost, not a number. See why it fits, how to set the goal, and how to group number columns."
lang: en
section: advanced-einstein-discovery
number: 1
slug: logistic-regression
icon: toggle-right
permalink: /en/advanced-einstein-discovery/logistic-regression/
video: "OIrIw3kVJ9c"
start: 3
end: 185
moments:
  - at: 13
    label: "When the result is not a number"
  - at: 37
    label: "Why a straight line fails"
  - at: 77
    label: "The sales example"
  - at: 114
    label: "Set the goal to Is Won = true"
  - at: 141
    label: "Group numbers into buckets"
questions:
  - q: "Why not use linear regression to predict won or lost?"
    a: "A straight line has no limits, so it can predict 110% or less than 0%. Logistic regression gives an S-shaped curve that always stays between 0 and 1, so the result can be read as a probability."
  - q: "What is the difference between equal count and equal width buckets?"
    a: "Equal count puts about the same number of rows in each bucket, so each average is based on similar evidence. Equal width gives each bucket the same number range, but the row counts can differ a lot."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Many business questions have only two answers. Will we win this deal? Will this customer leave? For these, Einstein Discovery uses logistic regression by default when you pick a yes or no column as the result.

A straight line does not work here. Think of study hours and passing an exam: after enough hours the line would promise more than 100%. A logistic curve flattens out near 0 and near 1.

The example predicts won opportunities:

1. Create a story from the opportunities dataset.
2. Change the goal. The tool first suggests Amount, because it takes the first column that can be a result.
3. Choose to maximize **Is Won: true**. Minimizing "false" is the same maths, but the insights are harder to read.

Number columns are cut into ten groups with about the same number of rows each. Keep that as a start. For a column such as age, groups of equal width can be easier to read, but then some bars hold very few rows.
