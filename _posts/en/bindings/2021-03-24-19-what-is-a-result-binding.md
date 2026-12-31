---
title: "Result binding: filter from detail back to parent"
description: "Product family exists only in the product dataset. A hidden query and a result binding pass its opportunities back, so the opportunity charts follow a click."
lang: en
section: bindings
number: 19
slug: what-is-a-result-binding
nav: "Result binding"
icon: waypoints
permalink: /en/bindings/what-is-a-result-binding/
video: "_PUHjhqmH9I"
start: 0
end: 193
moments:
  - at: 0
    label: "When connections are not enough"
  - at: 57
    label: "Product family is only on products"
  - at: 97
    label: "The hidden query as a bridge"
  - at: 140
    label: "The limit of 10,000 rows"
questions:
  - q: "Why can Connect Data Sources not pass a click on product family to an opportunity chart?"
    a: "The opportunity dataset has no product family field, so there is nothing to connect. You need a field that both datasets have, such as the opportunity ID."
  - q: "What are the risks of a result binding?"
    a: "It passes only the rows its query returns, so a row limit can cut the list without a warning. A very long list can also make the filter fail or slow the dashboard down."
snippets:
  - title: "The hidden query on the product dataset"
    lang: json
    code: |
      "Result_Step_1": {
        "type": "aggregateflex",
        "query": {
          "measures": [["count", "*"]],
          "groups": ["Opportunity.Name"],
          "limit": 10000
        }
      }
links:
  - title: "Bind queries from different datasets"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
You have opportunities in one dataset and products in another. Connecting the two on opportunity name or industry works, because both datasets have these fields. Product family is different. It exists only on the product side.

A result binding builds a bridge in two parts:

1. A hidden query on the product dataset, grouped by opportunity. When someone clicks "Accessories", faceting leaves only the opportunities with accessories in it.
2. A filter on each opportunity chart that takes this list of opportunities from the result.

The weak point is the size of the list. More than 10,000 values will not work. The limit of the hidden query matters too: a query made in the designer usually stops at 2,000 rows, so raise its limit if the list can be longer.

Before you build it, ask what the user wants. If the question is really about products, a link to a product dashboard is often the better answer.
