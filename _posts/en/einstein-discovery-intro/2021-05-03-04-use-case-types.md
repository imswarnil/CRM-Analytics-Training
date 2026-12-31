---
title: "Number or yes/no: which use cases fit Einstein Discovery"
nav: "Number or yes/no"
description: "Einstein Discovery predicts a number or one of two results. See examples by industry and learn to turn a business problem into a metric."
lang: en
section: einstein-discovery-intro
number: 4
slug: use-case-types
icon: binary
permalink: /en/einstein-discovery-intro/use-case-types/
video: "R1xLX3gdl0Q"
start: 876
end: 1144
moments:
  - at: 887
    label: "Two main types of outcome"
  - at: 921
    label: "The tool detects the type"
  - at: 975
    label: "What each type looks like"
  - at: 1023
    label: "Business questions as examples"
  - at: 1084
    label: "From a problem to a metric"
  - at: 1117
    label: "Use cases by industry"
questions:
  - q: "Which regression does Einstein Discovery use by default for a number, and which for yes or no?"
    a: "Linear regression for a number and logistic regression for a yes or no outcome. It decides from the type of the outcome column."
  - q: "Can Einstein Discovery predict more than two categories?"
    a: "Yes, today it can. A multiclass model handles a text outcome with more than two values. In 2021 it was limited to numbers and two-value outcomes."
  - q: "A manager says \"we are losing money\". How do you make that a prediction project?"
    a: "Find one metric that can be measured per record and that people can influence, such as discount per deal or days to close. Then decide whether to maximize or minimize it."
links:
  - title: "Trailhead: Get to know Einstein Discovery"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
First look at the thing you want to predict. Its type decides the method.

**A number.** How much revenue will this deal bring? How many days until it closes? Einstein Discovery uses linear regression here.

**One of two results.** Will this customer leave? Will this lead convert? Here it uses logistic regression. You do not choose the method yourself; the tool checks the outcome column and picks it.

Since this video was made, Salesforce has added a third type: a text outcome with more than two possible values.

Real projects do not begin with a neat column. They begin with a complaint, such as "we are too slow" or "customers are leaving". Your job is to turn that into one metric that can go up or down:

1. Write down the complaint.
2. Ask how the business would measure an improvement.
3. Check that this value exists for each record.

The usual mistake is to keep the goal vague.
