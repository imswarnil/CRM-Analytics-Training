---
title: "Forecast, cluster and pivot in a recipe"
nav: "Forecast, cluster, pivot"
description: "Beyond formulas, a recipe can detect sentiment, fill missing values, forecast a measure, cluster rows and pivot. See what each one is for."
lang: en
section: recipes
number: 21
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: /en/recipes/how-to-forecast-cluster-and-pivot/
video: "2wrjldh2BIE"
start: 118
end: 256
moments:
  - at: 118
    label: "Sentiment and missing values"
  - at: 148
    label: "Forecast with time series"
  - at: 176
    label: "Cluster similar rows"
  - at: 201
    label: "Pivot in the Aggregate node"
  - at: 214
    label: "Where to read more"
questions:
  - q: "What does pivoting do in the Aggregate node?"
    a: "It turns the values of a field into columns. For example, each region gets its own column with the sum of amount, and there is still one row for each month."
  - q: "What is a cluster transformation used for?"
    a: "It puts similar rows in groups by the columns you choose and writes the group on each row. A common use is customer segments that you did not define in advance."
links:
  - title: "Salesforce Blogger: Clustering in Three Steps"
    url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
Some transformations use machine learning and need no code.

- **Detect Sentiment** reads a text column and scores it, or labels it positive, negative or neutral. It supports English only.
- **Predict Missing Values** fills gaps in a text column by looking at related columns.
- **Time Series Forecasting** adds future values of a measure, such as sales for the next quarter. You need a date.
- **Cluster** puts similar rows together and writes the group on each one. Use it to find segments.

**Pivot** is different. It is an option in the **Aggregate** node, called **Group Columns**, and it turns the values of a field into columns. You can use up to two fields. Pick fields with few values, because each value adds columns.

In the video, the last three are still in pilot. All became generally available in Summer '21, so you no longer have to ask Salesforce for them.

Label predicted values clearly, because a forecast is a guess.
