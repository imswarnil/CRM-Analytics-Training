---
title: "Remove duplicate columns with model improvements"
nav: "Fix duplicate columns"
description: "Two columns with the same information split one effect in half. Use the improvement suggestions to find them, then decide yourself what to drop."
lang: en
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: /en/advanced-models/how-to-remove-duplicate-columns/
video: "OIrIw3kVJ9c"
start: 1010
end: 1172
moments:
  - at: 1010
    label: "Two half effects in one prediction"
  - at: 1040
    label: "Why the run took so long"
  - at: 1065
    label: "The Chicago and Illinois example"
  - at: 1089
    label: "Open the improvements list"
  - at: 1132
    label: "Decide what to drop"
questions:
  - q: "Do duplicate columns always damage the prediction itself?"
    a: "Usually not much, because the split effects still add up. What suffers is the explanation: each column looks weaker than it is, and the results change easily between runs."
  - q: "Should you accept every suggestion the tool makes about your columns?"
    a: "No. It sees statistics, not your business. Drop exact copies, but think before you remove a column that people can act on or that explains something different."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Ask the story for a prediction and look at the bars. Vertical and VCode each show about the same small effect, -0.35 and -0.31. It is really one effect cut in two.

This makes the numbers hard to explain. Say the model gives Chicago +5 and Illinois +5. If somebody asks what a Chicago customer is worth, the right answer is 10, because Chicago is in Illinois. Read one number alone and you are wrong by half.

The **Improvements** button lists such problems for you:

- VCode and vertical are identical
- region and account executive are 99.9% similar
- amount and promotion are related, maybe because promotions go to larger deals

Today the same kind of advice appears as alerts on the model page.

You still decide. The example drops VCode, because vertical is easier to read. It keeps region, amount and promotion, and creates a new story. Now there are two good candidates, and you need a fair way to compare them.
