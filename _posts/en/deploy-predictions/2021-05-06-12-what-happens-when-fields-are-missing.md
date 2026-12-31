---
title: "What happens when fields are missing in a prediction"
nav: "Missing field values"
description: "You still get a score when a value is missing, but it is less reliable. See how to use fields from a parent record and why every field needs a map."
lang: en
section: deploy-predictions
number: 12
slug: what-happens-when-fields-are-missing
icon: unlink
permalink: /en/deploy-predictions/what-happens-when-fields-are-missing/
video: "rrJG90wzjqw"
start: 27
end: 138
moments:
  - at: 27
    label: "The next two ways to use it"
  - at: 39
    label: "Several models, one prediction"
  - at: 55
    label: "Use fields from a parent record"
  - at: 69
    label: "A score without all the values"
  - at: 113
    label: "Where the arrows are"
questions:
  - q: "How can you see that a prediction was made without some fields?"
    a: "In the API response, the import warnings list the missing columns. On the prediction in Model Manager, warnings also point to columns that are not filled."
  - q: "An opportunity model needs the industry of the account. Do you copy the field to the opportunity?"
    a: "No. In the field mapping you can go from the opportunity to its parent account and choose the industry there."
---
You have used the prediction on a record page. Next come datasets and the API. Before that, one rule applies to all three: the prediction is only as good as the values it gets.

Imagine you ask a colleague how much you will sell. You tell them the city and the product, but not the month or the discount. They will still give you a number. It is just a weaker one. Einstein Discovery behaves the same way. It does not stop with an error, so nobody may notice.

To avoid this:

- Map every column of the model to a field.
- Use fields from related records. In the mapping screen, a small arrow next to a field opens the parent object. From an opportunity you can reach the account and its fields.
- Take values that are not in Salesforce from an extra dataset.

If you have several models under one prediction, check this for each of them. They can use different columns.
