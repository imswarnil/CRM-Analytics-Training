---
title: "Strong predictor and duplicate alerts: what to do"
nav: "Predictor and duplicates"
description: "Two alerts need a decision: a column that predicts the outcome too well, and two columns that say the same thing. How to check each one and act."
lang: en
section: einstein-discovery-stories
number: 11
slug: strong-and-duplicate
icon: copy
permalink: /en/einstein-discovery-stories/strong-and-duplicate/
video: "N1Z7GYS16Ug"
start: 483
end: 717
moments:
  - at: 485
    label: "A column that knows too much"
  - at: 512
    label: "Example: the churn reason"
  - at: 525
    label: "35% for city is not a problem"
  - at: 582
    label: "Mark sensitive columns"
  - at: 609
    label: "Promotion and discount move together"
  - at: 689
    label: "Keep one or both?"
questions:
  - q: "A strong predictor alert shows 99% for one column. What do you suspect?"
    a: "Data leakage. The column is probably filled in after the result is known, or calculated from it, so it will be empty when you need a real prediction."
  - q: "How do two columns end up as duplicates in business data?"
    a: "Often because of a rule, for example every coupon has a 10% discount. It can also be a code and its name, or a value calculated from another column."
---
**Strongest predictor.** This alert says that one column alone tells a lot about the result. Think of a churn model with a churn reason in it. The reason exists only for customers who have left, so the column gives the answer away and must go.

Here the alert is about city, with 35%. A city is known before the sale, and 35% is not close to certainty. So there is no leak. Remove it as a test if you like, and compare the two versions.

**Duplicates.** This alert says that promotion and discount behave alike. Maybe every coupon comes with 10% off. The model then cannot tell which of the two makes the difference.

Ask the business if there is a rule:

- **Yes, always the same pair.** Keep one column.
- **No, it just happened.** Keep both, and compare the model quality with and without.

An alert is a question, not an order. The tool sees numbers that move together, but it does not know why.
