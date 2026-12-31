---
title: "Deploy a prediction without a Salesforce object"
nav: "Deploy without an object"
description: "To score a dataset or call a prediction by API, deploy the same model again without an object. The wizard is shorter: no field map, no end state."
lang: en
section: deploy-predictions
number: 13
slug: how-to-deploy-without-an-object
icon: package
permalink: /en/deploy-predictions/how-to-deploy-without-an-object/
video: "rrJG90wzjqw"
start: 138
end: 326
moments:
  - at: 138
    label: "Score a dataset"
  - at: 168
    label: "Test the model quietly"
  - at: 182
    label: "A list of top deals on a dashboard"
  - at: 209
    label: "A second prediction is needed"
  - at: 253
    label: "Deploy the same model again"
  - at: 284
    label: "Choose no Salesforce object"
questions:
  - q: "A sales rep wants to see the most promising deals first. Is the card on the record page enough?"
    a: "No, because the card shows one deal at a time. Score all open deals and show them in a sorted list or dashboard, then use the card for the details."
  - q: "Can the same model be behind two predictions?"
    a: "Yes. You can deploy it once for an object and once without one. When you improve the model, update both, or they will give different answers."
---
A card is good for one record. A sales rep with 80 open deals wants a list with the best chances at the top. For that you add the prediction to a dataset and build a dashboard on it.

It also helps with testing. Score the data every day, tell nobody, and see how close the model comes to the real results.

The prediction from the last video belongs to the Daily Sales object. For a dataset you deploy the same model a second time:

1. Open the model and click **Deploy Model**.
2. Create a new prediction. Put something like EXT in the name, so you can tell the two apart.
3. Choose to deploy without connecting to a Salesforce object.
4. Set segments if you have several models, and the fields users can change.
5. Deploy.

There is no field mapping, no prediction field and no terminal state in this version. You connect the columns later, where you use the prediction. The API can use it too.
