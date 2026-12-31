---
title: "Deploy a model to a Salesforce object and map its fields"
nav: "Object and field mapping"
description: "Start the deployment, choose the object, and connect each model column to a field. If a value is not on the object, read it from another dataset."
lang: en
section: deploy-predictions
number: 7
slug: how-to-map-fields-to-an-object
icon: cable
permalink: /en/deploy-predictions/how-to-map-fields-to-an-object/
video: "yS1hQtdjGr4"
start: 1544
end: 1702
moments:
  - at: 1557
    label: "Name the new prediction"
  - at: 1595
    label: "Match columns to fields"
  - at: 1621
    label: "A value the object does not have"
  - at: 1659
    label: "What is missing at scoring time"
  - at: 1672
    label: "Read it from a second dataset"
  - at: 1696
    label: "Examples from sales and service"
questions:
  - q: "The model uses the number of open cases, but the opportunity has no such field. How can you still score it?"
    a: "Keep a small dataset with the number of cases per account and connect it during field mapping with a shared key. Another way is to store the number in a field on the object."
  - q: "Why does the field mapping sometimes fill itself in?"
    a: "The names of the model's columns match the names of the fields on the object. Still check each pair, because a similar name can hold different data."
links:
  - title: "Trailhead: Deploy a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Click **Deploy Model** and follow the wizard.

1. **Name the prediction.** You will pick it from a list later, so make the name clear.
2. **Choose the object.** Here it is Daily Sales. There is also an option without an object, for datasets and the API.
3. **Map the fields.** Every column in the model needs a field on the object. If the names match, the wizard does it for you.

Step 3 can bring a surprise. Suppose you trained with the temperature of each day, taken from a weather file. The Daily Sales object has no temperature. When a new record is scored, the model gets nothing for that column, and the result is worse.

The solution is a second dataset with the missing values. You tell the wizard which field links the two, for example a shared ID, and it reads the temperature from there. Refresh that dataset often.

Typical cases are the number of activities for an opportunity, or the number of support cases for a customer.
