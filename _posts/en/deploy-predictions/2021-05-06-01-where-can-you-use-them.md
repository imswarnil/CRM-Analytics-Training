---
title: "Where can an Einstein Discovery prediction be used?"
nav: "Three places to use it"
description: "The path from data to a deployed prediction, and the three places it can go: a Salesforce object, a CRM Analytics dataset, or another system by API."
lang: en
section: deploy-predictions
number: 1
slug: where-can-you-use-them
icon: workflow
permalink: /en/deploy-predictions/where-can-you-use-them/
video: "yS1hQtdjGr4"
start: 41
end: 221
moments:
  - at: 53
    label: "Combine data into one dataset"
  - at: 105
    label: "Take a look before you train"
  - at: 143
    label: "A prediction is a named holder"
  - at: 167
    label: "On a Salesforce record"
  - at: 181
    label: "By API or into a dataset"
  - at: 208
    label: "More than a score"
questions:
  - q: "When would you score a dataset instead of a Salesforce object?"
    a: "When people need many predictions in one dashboard, when the data is not on a Salesforce object, or when you want to test the model quietly before users see it."
  - q: "What does a prediction give you besides the score?"
    a: "The main reasons for the score, and suggested changes to the fields that a user can influence. How much of this you get depends on where you use the prediction."
links:
  - title: "Trailhead: Predict and Improve Outcomes"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
The work before deployment follows a fixed path. Bring data from Salesforce or elsewhere, combine it into one dataset, look at it in a lens, and train a model. You may end up with several, for example one per region or one for large deals and one for small.

To use them you create a **prediction**. Think of it as a box with a name. Salesforce calls the box, and the models are inside. You can replace a model later without changing the pages that show it.

The prediction can be used in three places:

1. **A Salesforce object.** Users see a card on the record page, and the score can be stored in a field.
2. **A dataset.** A job adds the score to each row, ready for dashboards.
3. **Another system.** It sends values through the API and gets the prediction back.

Decide this early. The place decides which fields are available when the score is calculated, and those are the only fields your model should need.
