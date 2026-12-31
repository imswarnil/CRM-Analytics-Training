---
title: "Paste a binding into a chart query and test it"
description: "Copy the finished binding into the groups of the chart, add the double quotes, clear the column map in the query and the widget, and test the toggle."
lang: en
section: bindings
number: 26
slug: how-to-paste-and-test-a-binding
nav: "Paste and test"
icon: clipboard-check
permalink: /en/bindings/how-to-paste-and-test-a-binding/
video: "-PB3oVmmQy8"
start: 991
end: 1183
moments:
  - at: 991
    label: "Copy the binding"
  - at: 1013
    label: "Replace the group and add quotes"
  - at: 1036
    label: "Column map in the query"
  - at: 1072
    label: "Column map in the widget"
  - at: 1119
    label: "Why both places"
  - at: 1171
    label: "Test the toggle"
questions:
  - q: "You paste a binding and the editor reports invalid JSON. What did you forget?"
    a: "Usually the double quotes around it. The whole binding must be a text value in the JSON."
  - q: "When does the column map in the query, and not the one in the widget, matter?"
    a: "When someone deletes the chart and drags the query onto the page again. The new widget copies the map of the query."
snippets:
  - title: "Before and after"
    lang: json
    code: |
      "groups": ["Name"]

      "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
  - title: "Group interactions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
The editor writes the binding, but you still have to put it in the right place.

1. Copy the binding.
2. In the query, find `groups` and delete the whole value, square brackets included. The binding already returns a list.
3. Type a pair of double quotes and paste the binding between them. The editor does not add them for you.
4. Scroll to `columnMap` in the query and replace its content with `null`.
5. Open the widget part and do the same there.
6. Save, open the preview and click both choices.

For now only the grouping changes, and the measure is still the sum of amount. That is what you want at this point: one change, one test.

If the chart shows an error, look at the column map in the widget first. It is easy to clear the one in the query and forget the other. The old map still names a field that is no longer in the result.
