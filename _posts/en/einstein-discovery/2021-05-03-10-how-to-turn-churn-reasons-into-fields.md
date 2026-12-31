---
title: "Turn churn reasons into dataset fields"
nav: "Reasons into fields"
description: "Use a phone company example to go from customer groups to churn reasons to fields such as time since last phone. This is feature engineering."
lang: en
section: einstein-discovery
number: 10
slug: how-to-turn-churn-reasons-into-fields
icon: smartphone
permalink: /en/einstein-discovery/how-to-turn-churn-reasons-into-fields/
video: "8j8znCSR_SU"
start: 766
end: 1108
moments:
  - at: 766
    label: "Churn at a phone company"
  - at: 786
    label: "Four groups of customers"
  - at: 826
    label: "Why the groups matter"
  - at: 851
    label: "Reasons in each group"
  - at: 929
    label: "Turn reasons into metrics"
  - at: 1056
    label: "The skill that makes the difference"
questions:
  - q: "What is feature engineering? Give an example."
    a: "Creating new input fields from the data you have. For example, turn the date of the last phone change into the number of months since that change."
  - q: "The business talks about customer groups that are not in your data. What do you do?"
    a: "Find out whether a rule can create them, such as age or plan type. Agree on the rule with the business, add the field in a recipe, and test whether it improves the model."
---
A phone company wants to know why subscribers leave. Do not start with the table. Start with the people, and work in three steps.

1. **Groups.** The business thinks of teenagers, older customers, families and business users.
2. **Reasons.** Each group leaves for its own reasons. Teenagers want the newest phone or have friends on another network. Older customers may find changing phones difficult. Families look for a good bundle.
3. **Fields.** Turn each reason into something you can measure. "Wants the newest phone" becomes the time since the last phone was replaced. "Friends on another network" becomes the number of calls to other networks.

Step 3 is what people call feature engineering. These fields are usually not in your data yet.

You will not get the full list right the first time, and that is fine. Run a first version and add fields later. What does not work is to load every column you have and hope that the model finds a reason nobody recorded.
