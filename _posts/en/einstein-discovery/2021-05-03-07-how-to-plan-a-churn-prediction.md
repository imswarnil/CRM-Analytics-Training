---
title: "Plan a customer churn prediction, step by step"
nav: "Example: customer churn"
description: "Use the six planning questions on customer churn: set the flag, a time window, the row level, the history and the inputs to avoid."
lang: en
section: einstein-discovery
number: 7
slug: how-to-plan-a-churn-prediction
icon: user-minus
permalink: /en/einstein-discovery/how-to-plan-a-churn-prediction/
video: "8j8znCSR_SU"
start: 4
end: 127
moments:
  - at: 4
    label: "The problem and the flag"
  - at: 17
    label: "Every customer leaves one day"
  - at: 45
    label: "Use a time window"
  - at: 57
    label: "One row per customer"
  - at: 82
    label: "Leave out the churn reason"
questions:
  - q: "How would you define a churn flag for a prediction?"
    a: "Tie it to a period, for example \"stopped buying within 12 months\". Then every customer is judged by the same rule."
  - q: "What is a strong indicator warning in Einstein Discovery?"
    a: "It says that one input explains almost all of the outcome. Often that field was filled in after the event, so check it and usually remove it."
---
Here are the six planning questions again, now with real answers for a churn project.

- **Problem:** we want fewer customers to leave.
- **Variable:** a flag that is true when a customer has stopped doing business with us.
- **Weak point:** sooner or later everybody stops. So add a window, for example one, two or three years, and count only customers who left inside it.
- **Row level:** each row is one customer.
- **History:** choose how many years to load, and make sure they match the window.
- **Inputs:** fields that could be known before the customer left.

The trap is the churn reason. It has a value only for customers who are already gone, so it gives the answer away. Einstein Discovery usually notices this and shows a warning about a strong indicator, but it is better to remove such a field yourself.

All of this takes one short meeting. Do it before you load any data, because changing the definition later means building the dataset again.
