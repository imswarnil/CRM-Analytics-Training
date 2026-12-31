---
title: "Accuracy, precision and recall: set the right threshold"
nav: "Precision and recall"
description: "A score becomes yes or no only with a threshold. Learn how accuracy, precision and recall change with it, and which one fits your business case."
lang: en
section: advanced-einstein-discovery
number: 10
slug: precision-and-recall
icon: target
permalink: /en/advanced-einstein-discovery/precision-and-recall/
video: "1vYfxiqKStU"
start: 123
end: 301
moments:
  - at: 129
    label: "Three metrics to focus on"
  - at: 156
    label: "A threshold turns a score into yes or no"
  - at: 169
    label: "The confusion matrix"
  - at: 196
    label: "Precision: do not waste money"
  - at: 261
    label: "Recall: do not miss a win"
questions:
  - q: "When do you care more about precision than recall?"
    a: "When a wrong yes is expensive, such as a costly gift or a visit. When a missed yes is worse, such as fraud or a customer about to leave, you want high recall."
  - q: "What happens to precision and recall when you raise the threshold?"
    a: "Recall goes down or stays the same, because fewer records are marked as yes. Precision usually goes up, because only the surest ones remain."
  - q: "Why can 95% accuracy be a bad result?"
    a: "If only 5% of customers leave, a model that always says \"stays\" is 95% accurate and finds nobody. Check recall and precision on the rare group too."
snippets:
  - title: "The formulas"
    lang: text
    code: |
      TP = predicted yes, was yes    FP = predicted yes, was no
      FN = predicted no,  was yes    TN = predicted no,  was no

      accuracy  = (TP + TN) / (TP + TN + FP + FN)
      precision = TP / (TP + FP)
      recall    = TP / (TP + FN)
      F1        = 2 * precision * recall / (precision + recall)
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
  - title: "Einstein Discovery: how good is my model really?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
A model gives a score between 0 and 1. To act, you need a yes or a no, so you choose a threshold. Everything above it is a yes.

A confusion matrix then counts four cases: right yes, right no, wrong yes and wrong no. Three metrics come from it.

- **Accuracy** is the share of all answers that were right. In the example, a threshold of 0.56 gives about 74%.
- **Precision** asks how many of your yes answers were right. Set the threshold very high and almost every pick is good, but you pick only five deals. This fits an expensive campaign.
- **Recall** asks how many real wins you found. Set the threshold low and you catch nearly all of them, and still drop the hopeless deals.

No setting is best for everyone. A sales team paid by commission will not accept a list of five deals. Ask what costs more, a wrong yes or a missed yes, before you choose.

F1, F2 and F0.5 combine precision and recall in one number, with different weights.
