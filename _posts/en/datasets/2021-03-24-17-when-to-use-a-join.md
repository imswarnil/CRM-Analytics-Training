---
title: "When to use joins"
nav: "When joins make sense"
description: "Keep base datasets clean for people who explore, and use joins for fixed dashboards or intermediate steps. Here is how to choose and what to document."
lang: en
section: datasets
number: 17
slug: when-to-use-a-join
icon: scale
permalink: /en/datasets/when-to-use-a-join/
video: "y75FIZalPHU"
start: 1950
end: 2211
moments:
  - at: 1950
    label: "Two subjects on one dashboard"
  - at: 1973
    label: "Base datasets for explorers"
  - at: 2028
    label: "One row each for predictions"
  - at: 2058
    label: "Where joined datasets fit"
  - at: 2126
    label: "Very large datasets"
  - at: 2183
    label: "Document what repeats"
questions:
  - q: "How do you show opportunities and cases on one dashboard without joining them?"
    a: "Keep two datasets and use connected data sources so a filter on one also filters the other. You can also link to a separate case dashboard, or blend both in SAQL."
  - q: "Why does Einstein Discovery need one row per outcome?"
    a: "The model learns from each row as one example. If an opportunity appears several times, it counts more than the others and the results are biased."
---
Ask first who will use the result.

**Keep one row per record** when people explore the data themselves or when several teams share the dataset. If a dashboard needs a second subject, connect the two datasets there, link to another dashboard, or blend them in SAQL.

Einstein Discovery needs the same thing. To predict whether a deal closes, each deal should be one row.

**Use a joined dataset** when:

- it is a step in between, which you aggregate afterwards
- it answers one special question, such as all accounts and all opportunities together
- the dashboard is fixed, and its builder knows which measures repeat
- one large dataset makes the queries simpler than several would

In these cases, consider turning off exploration for viewers, so nobody sums a repeated amount by accident.

Always describe a joined dataset: what was joined, what one row is and which measures need an average.
