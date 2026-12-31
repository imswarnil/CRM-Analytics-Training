---
title: "What is Einstein Discovery?"
description: "Einstein Discovery finds what drives a result in a dataset, builds a model from it, and shows users a prediction with the reasons behind it."
lang: en
section: crm-analytics-basics
number: 6
slug: einstein-discovery
nav: "Einstein Discovery"
icon: sparkles
permalink: /en/crm-analytics-basics/einstein-discovery/
video: "aPwndqsmaGk"
start: 861
end: 989
moments:
  - at: 861
    label: "What a story tells you"
  - at: 889
    label: "Deploy a model as a prediction"
  - at: 939
    label: "Insights on standard reports"
questions:
  - q: "What is the difference between a story and a prediction?"
    a: "A story explains what drove a result in past data. A deployed model uses those patterns to score new records and shows the main reasons for each score."
  - q: "What kinds of result can Einstein Discovery predict?"
    a: "A number, such as the value of a deal. One of two results, such as won or lost. Or one of several categories."
links:
  - title: "Trailhead: Einstein Discovery features and insights"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-quick-look/meet-einstein-discovery
---
The third layer is intelligence, and its tool is Einstein Discovery. The work goes in this order:

1. Create a **story** on one dataset. It shows which factors have the most influence on a result, and explains them.
2. Check the **model** behind the story. If you ask for predictions, every story has one.
3. **Deploy** it as a prediction. Users see a score, the reasons and a suggested action, without the statistics.
4. **Monitor** it. Watch how many predictions run, whether there are alerts and whether accuracy is falling.

There is also a version for ordinary Salesforce reports. With the right permission, a user presses a button on a report and gets trends and differences, including a comparison with the last time it was run.

Salesforce has since renamed stories to models, so newer screens may say "model" where the video says "story". The usual mistake is to stop after step 3, because a model nobody watches gets worse quietly.
