---
title: "When one model is not enough: deals and churn"
nav: "When to split a model"
description: "Early and late deals have different data, and churn can mean many things. Learn when to build several models instead of one for all records."
lang: en
section: einstein-discovery
number: 9
slug: when-one-model-is-not-enough
icon: split
permalink: /en/einstein-discovery/when-one-model-is-not-enough/
video: "8j8znCSR_SU"
start: 397
end: 766
moments:
  - at: 402
    label: "The simple version of deal scoring"
  - at: 462
    label: "Deals are not all equal"
  - at: 508
    label: "Three models for three stages"
  - at: 552
    label: "Split by amount or account type"
  - at: 618
    label: "What does churn mean here?"
  - at: 723
    label: "The expert decides"
questions:
  - q: "Why would you build separate models for early and late opportunities?"
    a: "Late deals have activities, team members and discounts that early deals do not have yet. One model would mix both groups and use fields that are empty for many rows."
  - q: "What is the risk of splitting data into too many models?"
    a: "Each model gets fewer rows, and Einstein Discovery needs at least 400 rows with a known outcome. You also have more models to monitor and update."
---
"Tell me if this deal will close" sounds like one dataset and one model. Look closer.

A new opportunity has few activities and hardly any discounts. A deal in the middle of the process may have 20 or 30 more filled fields. A deal near the end has even more. So it can be better to build one model for each group of stages.

Churn has a similar problem. Before you predict it, ask:

- Did the customer leave completely, or cancel one product?
- How many cancelled products count as churn?
- Do we wait until they leave, or do we already react when usage falls?

Each answer gives a different outcome column, and perhaps a different model.

An experienced sales or service person sees these differences faster than any tool, so bring one into the project early. But do not split only because you can. Each group needs enough rows, and every extra model is one more thing to maintain.
