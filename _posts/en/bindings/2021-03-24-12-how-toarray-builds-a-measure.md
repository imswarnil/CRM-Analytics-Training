---
title: "toArray: build a measure or filter inside a binding"
description: "Use toArray to put separate values into one list, such as a function and a field for a measure, or a field name and a value for a complete filter."
lang: en
section: bindings
number: 12
slug: how-toarray-builds-a-measure
nav: "Build a list with toArray"
icon: list-plus
permalink: /en/bindings/how-toarray-builds-a-measure/
video: "cTMxqvR6Txc"
start: 1330
end: 1453
moments:
  - at: 1330
    label: "Sum or count from a toggle"
  - at: 1345
    label: "A measure from two parts"
  - at: 1358
    label: "A complete filter in one binding"
  - at: 1408
    label: "Read the result step by step"
questions:
  - q: "What does toArray do in a binding?"
    a: "It turns single values into a list, and lists into a list of lists. You need it when cell returns one value but the query property expects a list."
  - q: "How is a measure stored in a compact query?"
    a: "As a small list with the function and the field, for example sum and Amount. All measures together form a list of these lists."
snippets:
  - title: "The function from a toggle, the field fixed"
    lang: json
    code: |
      "measures": [
        "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
      ]
  - title: "What toArray returns"
    lang: js
    code: |
      toArray("sum", "Amount")
      // ["sum", "Amount"]
---
In a compact query a measure is a small list with two parts: the function and the field. A toggle may give you only the function, for example "sum" or "count". `toArray` puts the missing part next to it.

The practice dashboard uses the same trick for a filter. The first item is the name of the field, written as fixed text. The second is the selected value, which also has to be a list, so there is a `toArray` inside the first one.

To read such a binding, start with the innermost brackets:

1. What does `cell` return?
2. What does the list look like after the first `toArray`?
3. Does the final shape match the JSON you are replacing?

There is often a simpler way. If the values in the custom query already contain the function and the field as a pair, one `cell` with `asObject` is enough. Choose the version that the next person can read.
