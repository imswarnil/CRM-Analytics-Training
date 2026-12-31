---
title: "Six questions to ask before you build a model"
nav: "Six planning questions"
description: "Plan an Einstein Discovery project with six questions about the problem, the outcome, the level of detail, the time range and the inputs."
lang: en
section: einstein-discovery
number: 6
slug: what-to-ask-before-you-build-a-model
icon: list-checks
permalink: /en/einstein-discovery/what-to-ask-before-you-build-a-model/
video: "R1xLX3gdl0Q"
start: 1300
end: 1597
moments:
  - at: 1300
    label: "Why use a template"
  - at: 1334
    label: "1 and 2: problem and variable"
  - at: 1392
    label: "3: is the variable sound?"
  - at: 1477
    label: "4: one row per what?"
  - at: 1506
    label: "5: how far back?"
  - at: 1532
    label: "6: which inputs?"
questions:
  - q: "How do you choose how many years of history to train on?"
    a: "Use the period that still looks like today's business. If the product, prices or process changed two years ago, older rows can teach the model rules that no longer apply."
  - q: "Why should a customer churn dataset have one row per customer?"
    a: "The model treats each row as one observation. If a customer appears many times, that customer counts more than others and the result is no longer about customers."
links:
  - title: "Trailhead: Get to know Einstein Discovery"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Answer these six questions on paper before you open the tool:

1. **What problem do we want to solve?** Agree on one, even if the meeting gives you ten.
2. **Which variable tracks it?** For lost customers, this could be a churn flag.
3. **Is anything wrong with that variable?** Every customer leaves one day, so a flag without a time limit says little. "Left within one year" is better. For a promotion, decide whether you measure after one day or one week.
4. **What does one row stand for?** One customer or one opportunity, with no repeats.
5. **How much history do we need?** Leave out years when the business worked differently.
6. **Which inputs make sense?** Use only what is known at the time of the prediction.

The last question catches many people. A lost reason is filled in after a deal is closed. With that field, the model looks nearly perfect in tests and is useless on open deals, where the field is still empty.
