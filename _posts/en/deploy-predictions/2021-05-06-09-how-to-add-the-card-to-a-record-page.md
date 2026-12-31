---
title: "Add the Einstein Predictions card to a record page"
nav: "Add the card to a page"
description: "Put the Einstein Predictions component on a Lightning record page, choose the right prediction, and show it to a small test group before everyone."
lang: en
section: deploy-predictions
number: 9
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: /en/deploy-predictions/how-to-add-the-card-to-a-record-page/
video: "yS1hQtdjGr4"
start: 1920
end: 2105
moments:
  - at: 1945
    label: "Open a Daily Sales record"
  - at: 1972
    label: "Edit the page"
  - at: 1997
    label: "Find the component"
  - at: 2010
    label: "Choose the prediction"
  - at: 2025
    label: "The score appears at once"
  - at: 2078
    label: "Show it to some users first"
questions:
  - q: "You add the Einstein Predictions component but cannot find your prediction. What do you check?"
    a: "The prediction must be deployed to the same object as the page. A prediction deployed without an object does not appear there. Also check that it is enabled in Model Manager."
  - q: "How can you test a prediction with ten users before the rollout?"
    a: "Set component visibility on the Lightning page, for example with a custom permission or a profile. Everyone else sees the page without the card."
links:
  - title: "Trailhead: Predict and Improve Outcomes"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
The prediction is deployed, but users do not see it yet. An admin adds it to the page.

1. Open any Daily Sales record. If the list is empty, change the view from recently viewed to all records.
2. Click the gear icon and choose **Edit Page**.
3. Drag **Einstein Predictions** to the page.
4. In the properties on the right, choose the prediction. Check the name, because several can look alike.
5. Save, and activate the page if Salesforce asks.

The card shows a score straight away, with reasons and suggestions. It calculates them when the page opens. This is not the same as the stored field, which is filled in another way.

Not sure that the model is ready? Use the visibility settings of the component and show it to a few people. This is often called a dark launch. You collect feedback and watch the accuracy, while nobody else changes their work because of a number you do not trust yet.
