---
title: "How a prediction reaches a Salesforce record page"
nav: "From data to record page"
description: "Follow the path from dataset to model to a score on the account page, with the reasons for the score and what the user can do to improve it."
lang: en
section: einstein-discovery
number: 2
slug: how-a-prediction-reaches-a-record-page
icon: panel-right
permalink: /en/einstein-discovery/how-a-prediction-reaches-a-record-page/
video: "R1xLX3gdl0Q"
start: 332
end: 588
moments:
  - at: 332
    label: "Part of CRM Analytics"
  - at: 359
    label: "Deploy, or score a dataset"
  - at: 389
    label: "Mix Salesforce and outside data"
  - at: 426
    label: "What the user sees"
  - at: 482
    label: "The score and its causes"
  - at: 545
    label: "Put the model to work"
questions:
  - q: "Why show the reasons next to a prediction score?"
    a: "A bare number is hard to trust and gives no next step. The top reasons and suggested improvements tell the user what to change on this record."
  - q: "Where can a deployed Einstein Discovery model be used?"
    a: "On Lightning record pages, in recipes that score a whole dataset, in automation such as flows, in Tableau, and in other systems through the API."
links:
  - title: "Trailhead: Deploy a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery is one layer of CRM Analytics, not a separate system. The path looks like this:

1. Bring data into a dataset, from Salesforce, from outside, or both.
2. Prepare it: join sources and add the fields you need.
3. Build a story, which has a model behind it.
4. Deploy the model as a prediction.
5. Show the result where people work, or write scores back into a dataset.

Now look at it from the user's side. A sales rep opens an account. Next to the fields and dashboards is a score, for example 77, with its main causes and a few ways to improve it.

This is how expert knowledge gets shared. A new rep sees hints that before only an experienced colleague could give, and can act without sending an email and waiting.

The part that goes wrong most often is the last step. A good model that never reaches a page, a list or a process changes nothing, so plan where the score will appear before you start building.
