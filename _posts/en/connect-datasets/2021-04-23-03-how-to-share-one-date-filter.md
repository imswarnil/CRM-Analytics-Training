---
title: "Make one date filter work for two datasets"
description: "A date widget filters only its own dataset. Connect the date field of both datasets and check that the numbers change when users pick a quarter."
lang: en
section: connect-datasets
number: 3
slug: how-to-share-one-date-filter
nav: "Connect a date filter"
icon: calendar-range
permalink: /en/connect-datasets/how-to-share-one-date-filter/
video: "ohWr_sTvH3c"
start: 364
end: 512
moments:
  - at: 364
    label: "Decide which dataset leads"
  - at: 392
    label: "Add a close date widget"
  - at: 438
    label: "The second dataset ignores the date"
  - at: 466
    label: "Connect the two date fields"
  - at: 486
    label: "Test with the current quarter"
questions:
  - q: "Why should you test a date filter on every chart?"
    a: "A chart from an unconnected dataset keeps its old numbers and gives no warning. The user then compares one quarter with all time and does not know it."
  - q: "Two datasets have different date fields, such as close date and created date. Should you connect them?"
    a: "Only if the business agrees that they mean the same thing for this dashboard. It works technically, but the charts then count different events in the same period."
---
Start by deciding which dataset leads. This dashboard is about opportunities, and the product chart only adds detail. So filters are built on the opportunity dataset and passed on to the products.

1. Drag in a date widget. Choose the opportunity dataset, not the product one, and the close date field.
2. In view mode, pick a period and watch a number in the product chart. In the example it stays at 353, so the date does not reach it.
3. Go back to edit mode and open **Connect Data Sources**.
4. Create a connection for close date: the date field of the first dataset, then the date field of the second.
5. Save and test with the current quarter. The number drops to 51.

Dates cause the most trouble, because the mistake is hard to see. The product chart still looks fine, but it shows all years next to one quarter of opportunities. Write down one number before you filter, then check that it changes.
