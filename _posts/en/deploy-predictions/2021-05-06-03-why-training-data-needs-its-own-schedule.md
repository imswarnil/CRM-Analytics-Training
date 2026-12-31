---
title: "Why training data deserves its own schedule"
nav: "Separate training data"
description: "Training data changes slowly, so do not rebuild it with your daily jobs. Create it in a separate dataflow and check rows, averages and balance."
lang: en
section: deploy-predictions
number: 3
slug: why-training-data-needs-its-own-schedule
icon: calendar-clock
permalink: /en/deploy-predictions/why-training-data-needs-its-own-schedule/
video: "yS1hQtdjGr4"
start: 580
end: 929
moments:
  - at: 607
    label: "Read the Daily Sales object"
  - at: 632
    label: "A separate job, once a month"
  - at: 711
    label: "Several objects in real projects"
  - at: 777
    label: "Check the rows and the average"
  - at: 839
    label: "Good cities, weak mail-in"
  - at: 878
    label: "When yes and no are not balanced"
questions:
  - q: "Why keep the job for training data apart from the daily jobs?"
    a: "It reads a lot of history that hardly changes, so a daily run wastes time and capacity. A separate job can run monthly and cannot delay the dashboards."
  - q: "How do you check quickly whether a churn dataset is balanced?"
    a: "Group the rows by the churn field in a lens and count them. If 95% are in one group, plan for it, and do not judge the model by accuracy alone."
---
Your dashboards need fresh data every day. A model does not. If you train on a million old records, one more day changes almost nothing.

So the dataset for training gets its own dataflow, with its own schedule. Once a month is enough in this example. The dataflow is very small: read the Daily Sales object, choose the fields, register the dataset in an app. A real one would join several objects, such as opportunities, accounts and products. For a new project you can do the same in a recipe.

Then open the dataset and check:

- **Rows:** about 30,000.
- **Average quantity:** 335.
- **Differences:** Boston and San Francisco sell more. Coupons sell well but are rare. Mail-in is common and sells little.

For a yes or no outcome, also count both answers. With 95,000 customers who stayed and 5,000 who left, the data is unbalanced. The model sees few examples of the group you care about most. A lens shows this in seconds.
