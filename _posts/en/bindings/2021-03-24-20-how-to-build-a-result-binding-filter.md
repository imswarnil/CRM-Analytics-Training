---
title: "Build a result binding filter step by step"
description: "Create the hidden query, add a filter to the target chart as a pattern, then replace its values with a binding to the result of the hidden query."
lang: en
section: bindings
number: 20
slug: how-to-build-a-result-binding-filter
nav: "Add the filter"
icon: list-tree
permalink: /en/bindings/how-to-build-a-result-binding-filter/
video: "_PUHjhqmH9I"
start: 193
end: 483
moments:
  - at: 193
    label: "Create the hidden query"
  - at: 225
    label: "Check that a click does nothing yet"
  - at: 266
    label: "Add a filter as a pattern"
  - at: 311
    label: "Copy the filter and remove it"
  - at: 358
    label: "Paste it into the right query"
  - at: 399
    label: "Write the binding"
questions:
  - q: "In a filter with a result binding, which field name goes first?"
    a: "The field of the query you are filtering. The field inside the column function belongs to the hidden query, and the two names can be different."
  - q: "Why add a normal filter before you write the binding?"
    a: "The designer writes the correct JSON for you. You then replace only the values and keep the brackets and the operator."
snippets:
  - title: "The filter on the opportunity chart"
    lang: json
    code: |
      "filters": [
        [
          "Name",
          "{{column(Result_Step_1.result, [\"Opportunity.Name\"]).asObject()}}",
          "in"
        ]
      ]
---
The JSON for a filter is easy to get wrong, so let the designer write the first version.

1. Create a query on the product dataset, grouped by the opportunity name. Call it something like `Result_Step` and leave it off the page.
2. Open the target chart, add a filter on opportunity name and pick any value.
3. Open the JSON and copy the `filters` part of that query.
4. Cancel, so that the test filter is not saved.
5. Open the JSON again, find the target query and paste the filter into it.
6. Replace the list of values with the binding.

Look at the two field names. In the opportunity dataset the field is `Name`. In the product dataset the same information is `Opportunity.Name`. The first is the field you filter, and the second is where the values come from.

The record ID of the opportunity would be a safer field than the name if you have it, because two opportunities can have the same name.
