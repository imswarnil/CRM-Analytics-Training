---
title: "Daily sales use case: what should a prediction do?"
nav: "Daily sales use case"
description: "See the end result first: a store manager enters a planned sale and gets a predicted quantity, the reasons, and a change that would sell more."
lang: en
section: einstein-discovery-stories
number: 1
slug: daily-sales-use-case
icon: shopping-cart
permalink: /en/einstein-discovery-stories/daily-sales-use-case/
video: "yys0c9zPyj4"
start: 187
end: 445
moments:
  - at: 187
    label: "The Daily Sales object"
  - at: 212
    label: "What one record says"
  - at: 239
    label: "A manager plans for May"
  - at: 293
    label: "Predicted quantity and reasons"
  - at: 333
    label: "Change the discount and save"
  - at: 396
    label: "The goal and the measure"
questions:
  - q: "Why should you design the end user's screen before you train a model?"
    a: "It tells you what to predict, for which record and at what moment. It also shows which fields the user can really change, and those must be in the training data."
  - q: "What is the difference between the records you train on and the records you score?"
    a: "Training records are finished, so their result is known. Scored records are still open, and the model estimates the result from the fields that are already filled in."
links:
  - title: "Trailhead: Get to Know Einstein Discovery"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
The example uses a custom object called Daily Sales. Each record holds a month, a city, a product, a promotion, a discount and the quantity sold. These are finished sales, so the result is known.

Now think of a store manager in Boston who plans hats for May. She creates a record without a quantity, because nobody knows it yet. A card on the page shows three things:

- the quantity the model expects
- the main reasons for that number
- a change that should raise it, such as a 5% discount

She changes the discount, saves, and has a plan.

To get there you need one clear goal. Here it is to sell more pieces, so the measure is daily quantity and you want it as high as possible. Money and profit are left out on purpose.

Write this down before you touch any data. Many projects go wrong because the team trains a model first and asks who will use it later.
