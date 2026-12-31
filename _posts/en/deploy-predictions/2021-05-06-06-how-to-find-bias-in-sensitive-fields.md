---
title: "Mark sensitive fields to find bias in your model"
nav: "Check for bias"
description: "A zip code can stand in for something you must not use, such as ethnicity. Mark a field as sensitive and see which other fields act as its proxy."
lang: en
section: deploy-predictions
number: 6
slug: how-to-find-bias-in-sensitive-fields
icon: shield-alert
permalink: /en/deploy-predictions/how-to-find-bias-in-sensitive-fields/
video: "yS1hQtdjGr4"
start: 1442
end: 1544
moments:
  - at: 1442
    label: "Bias needs a decision"
  - at: 1454
    label: "Mark the field as sensitive"
  - at: 1467
    label: "The shield next to an insight"
  - at: 1480
    label: "Fields that act as a stand-in"
  - at: 1504
    label: "Clean up old versions"
questions:
  - q: "What is a proxy variable?"
    a: "A field that looks harmless but carries almost the same information as a sensitive one. A zip code, for example, can reveal a lot about income or ethnicity."
  - q: "The tool marks a field as a proxy for a sensitive one. Must you remove it?"
    a: "Not automatically. Check how strong the link is, whether the field is needed, and what your legal or ethics team says. For decisions about people, such as loans, remove it if you are in doubt."
---
Some fields must not decide what happens to a person: age, gender, ethnicity. Leaving them out is the first step, but it is not always enough.

Think of a bank that approves loans. The model has no field for ethnicity, but it has the zip code. In some cities the zip code says nearly the same thing. The model could treat people unfairly without anyone noticing. A field like that is called a proxy.

Einstein Discovery can help you look for it:

1. Open the settings and click the sensitive field.
2. Turn on the check for bias.
3. Run the model again.

A shield now marks the insights that use the field. The tool also warns about other fields that behave like it.

The tool only shows the risk. People have to decide if the field stays, and it is good to write down the reason.

After this check, delete the versions you do not need. Then you deploy the right one.
