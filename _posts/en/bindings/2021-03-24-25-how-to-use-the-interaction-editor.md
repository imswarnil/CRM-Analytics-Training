---
title: "Create a binding in the advanced editor"
description: "Let the advanced editor write the binding: choose the source query, the data and the format, and check the result before you copy it to the chart."
lang: en
section: bindings
number: 25
slug: how-to-use-the-interaction-editor
nav: "Binding editor"
icon: sliders-horizontal
permalink: /en/bindings/how-to-use-the-interaction-editor/
video: "-PB3oVmmQy8"
start: 666
end: 991
moments:
  - at: 666
    label: "Open the advanced editor"
  - at: 738
    label: "What we want to replace"
  - at: 766
    label: "Choose the source query"
  - at: 822
    label: "Pick the data"
  - at: 865
    label: "Column fits a grouping"
  - at: 959
    label: "Selection and asObject"
questions:
  - q: "What does the advanced editor add compared with the dashboard JSON?"
    a: "It shows only the selected widget and its query. It also builds the binding from your choices and shows the value it returns, so you see a mistake before you save."
  - q: "Why is it useful to look at the result before you switch to selection?"
    a: "The result shows all the values the source can give, so you can check the column and the shape. Then you change it to selection for the real binding."
snippets:
  - title: "The binding the editor writes for groups"
    lang: js
    code: |
      {{column(Static_1.selection, ["group_by"]).asObject()}}
links:
  - title: "Data serialization functions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
You no longer have to search the whole dashboard file. Select the chart and open the **Advanced Editor**. It shows two small parts, the widget and its query, and it can build the binding for you.

1. Choose **Create Interaction**.
2. Pick the source query. The preview shows its rows, so you can check that it is the right one.
3. Choose the kind of data: cell, column or row. For a grouping, take column, because the property is a list.
4. Choose the field, here `group_by`.
5. Set the source to selection, since the user will click.
6. Set the format to object.

At each step you see the binding and the value it returns. Start with the result to see what the query offers, and change to selection at the end.

The preview is there to help, not to decide. In the video it does not show the double quotes for a string, so compare the syntax with the property you are replacing.
