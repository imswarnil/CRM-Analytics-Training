---
title: "Debug a binding: a missing bracket and other mistakes"
description: "The new result binding shows an error. Follow a calm way to check a binding: the query ID, the field names, the escaped quotes and every bracket."
lang: en
section: bindings
number: 21
slug: how-to-find-the-mistake
nav: "Find the mistake"
icon: search
permalink: /en/bindings/how-to-find-the-mistake/
video: "_PUHjhqmH9I"
start: 483
end: 710
moments:
  - at: 483
    label: "The first test fails"
  - at: 511
    label: "Check the names"
  - at: 568
    label: "Find the missing bracket"
  - at: 601
    label: "The filter works"
  - at: 629
    label: "Add it to every chart"
  - at: 655
    label: "Watch the row count and speed"
questions:
  - q: "A binding shows an error. In what order do you check it?"
    a: "First the query ID, then the field names, then the quotes and brackets, and last whether the shape fits the property. Comparing it with a binding that works is the fastest test."
  - q: "You added a result binding to one chart. Why do the others not react?"
    a: "The binding is a filter inside one query. Every query that should follow the click needs its own copy."
snippets:
  - title: "The mistake and the fix"
    lang: js
    code: |
      // the square bracket after the field is not closed
      column(Result_Step_1.result, ["Opportunity.Name").asObject()

      // correct
      column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
  - title: "Interaction errors"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
The binding is typed by hand and the widget shows an error. This happens to everybody. Check in a fixed order instead of changing things at random:

1. **The query ID.** Search the file for it. If the only match is your binding, the ID is wrong.
2. **The field names.** Compare them with the source query, including capitals and dots.
3. **The quotes.** Inside the JSON each one needs a backslash.
4. **The brackets.** The `column` function needs a square bracket and a round bracket at the end, before `.asObject()`. One of them was missing here.

After the fix, a click on "Accessories" shows only the industries that have deals with accessories.

It works for one chart only. Copy the filter into each opportunity query that should follow the click.

Do not add too many. Every click runs the hidden query first and the charts after it, and users feel that wait. One hidden query can serve several charts.
