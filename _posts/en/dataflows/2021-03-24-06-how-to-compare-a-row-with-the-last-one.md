---
title: "computeRelative: compare a row with the last one"
description: "computeRelative reads the previous, next or first row of a group. Use it to store the last stage, the last amount and the change between two snapshots."
lang: en
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: "What computeRelative does"
icon: arrow-up-down
permalink: /en/dataflows/how-to-compare-a-row-with-the-last-one/
video: "fiVVRLc58Yw"
start: 1114
end: 1308
moments:
  - at: 1114
    label: "Same row or across rows"
  - at: 1141
    label: "First, previous, current and next"
  - at: 1170
    label: "Common uses"
  - at: 1206
    label: "The fields we will build"
  - at: 1239
    label: "Upload the snapshot file"
questions:
  - q: "What is the difference between computeExpression and computeRelative?"
    a: "computeExpression uses fields of the same row. computeRelative reads the same field in other rows of a sorted group, such as the previous or the first one."
  - q: "Give a business case for computeRelative."
    a: "Showing which deals went backwards. With one row per deal per month, it can store the previous stage and amount next to the current ones, so you can filter on the change."
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Some questions need two rows. Did this deal grow since last month? What stage was it in before? A computeExpression node sees only one row. A computeRelative node can look up and down.

It has four positions: the current row, the previous one, the next one, and the first one in the group. There is no "last", but you can get it by sorting the other way round.

You can do similar things in a dashboard with window functions. The difference is that a dataflow saves the answer as a normal column. You can then filter and group by it.

The exercise uses a small CSV file. It holds the same opportunities, saved once a month for a few months, with the stage and amount at that time. From it we will build three fields:

1. The previous stage.
2. Whether the amount went up, down or stayed the same.
3. The change in percent.

Upload the file as a dataset first and wait until it is created.
