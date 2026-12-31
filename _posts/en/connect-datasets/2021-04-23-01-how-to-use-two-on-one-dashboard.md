---
title: "Use two datasets on one dashboard"
description: "Add a chart from another dataset to a dashboard, and see why it does not react when users click the other charts. Different datasets do not filter each other."
lang: en
section: connect-datasets
number: 1
slug: how-to-use-two-on-one-dashboard
nav: "Add a second dataset"
icon: database
permalink: /en/connect-datasets/how-to-use-two-on-one-dashboard/
video: "ohWr_sTvH3c"
start: 3
end: 231
moments:
  - at: 3
    label: "One dataset is best, two can happen"
  - at: 28
    label: "Shared fields make it possible"
  - at: 54
    label: "A new request: product family"
  - at: 96
    label: "Add a chart from another dataset"
  - at: 164
    label: "Two datasets on one dashboard"
  - at: 193
    label: "Why the new chart does not change"
questions:
  - q: "What is faceting in a CRM Analytics dashboard?"
    a: "A click in one chart filters the other charts. It works by itself only between queries on the same dataset."
  - q: "Users ask for a field that your dataset does not have. What are your options?"
    a: "Add it to the dataset in the recipe if it has the same level of detail. If it is more detailed, such as products of an opportunity, add a chart from a second dataset and connect the two."
---
One dataset for each dashboard is the simplest design, but requests change. Here users like the opportunity dashboard and ask to see **product family** too. The opportunity dataset has no such field, because one opportunity can hold many products.

You could rebuild the data. If a dataset about opportunity products already exists, it is quicker to use it:

1. Edit the dashboard and drag in a chart.
2. If the wizard opens on the current dataset, go back and choose the other one.
3. Name the query, add a measure and group by product family.
4. Place it on the canvas.

Now test it. Click an industry and every chart changes except the new one. Nothing is broken: CRM Analytics filters charts together only when they use the same dataset.

You can connect them, but only if both datasets contain the same fields. So plan ahead. When you build the product dataset, bring in the account and opportunity fields as well.
