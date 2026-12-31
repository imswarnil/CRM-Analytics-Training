---
title: "Do you need a binding? Three choices"
description: "Faceting, connected data sources and facet settings solve most dashboard interactions with clicks. See which cases still need a binding in the JSON."
lang: en
section: bindings
number: 3
slug: when-do-you-need-a-binding
nav: "When you need one"
icon: git-compare
permalink: /en/bindings/when-do-you-need-a-binding/
video: "vVw8j_tw7KQ"
start: 764
end: 990
moments:
  - at: 764
    label: "Three ways to connect widgets"
  - at: 800
    label: "Connect two datasets"
  - at: 852
    label: "One connection for each shared field"
  - at: 881
    label: "Choose which queries listen"
  - at: 935
    label: "What is left for bindings"
questions:
  - q: "A chart must ignore the selection of one other chart. Do you need a binding?"
    a: "No. Open the faceting settings of the query and include or exclude the queries you want."
  - q: "Give two examples where only a binding works."
    a: "Changing the grouping or measure of a chart from a toggle, and passing the results of one query into a property such as a chart label."
  - q: "What is an interaction in the Salesforce documentation?"
    a: "It is the newer name for a binding. Salesforce changed the word in Spring '20, but most people still say binding."
links:
  - title: "Interactions: limitations"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
---
Bindings were once the answer to almost everything. Today, check the simpler tools first, because they are easier to build and to hand over.

1. **Faceting.** Queries on the same dataset filter each other without any work.
2. **Connected data sources.** Two datasets that share a field, such as industry, can be linked in the designer. Make one connection for each field that people click on.
3. **Facet settings of a query.** Choose all, include, exclude or none to decide which other queries it reacts to.

What remains for a binding is a change to the query or the widget itself: another grouping, another measure, a label that follows the selection, or a filter that must pass from a detailed dataset to a higher level.

Ask one question before you start: am I only filtering, or am I changing the chart? For plain filtering, the first three tools are usually enough.

Salesforce documentation now calls bindings "interactions". Both words mean the same thing.
