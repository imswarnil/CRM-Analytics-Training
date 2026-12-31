---
title: asString vs asObject in CRM Analytics bindings
description: Learn what asString and asObject do at the end of a binding, which shape cell, column and row need, and how to check the JSON you are replacing.
lang: en
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString or asObject
icon: table-properties
permalink: "/en/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: The last part of a binding
- at: 1317
  label: What each one returns
- at: 1379
  label: A row is a list of lists
- at: 1403
  label: Match the shape you replace
- at: 1452
  label: A color is a string
questions:
- q: When do you use asObject and when asString?
  a: Use asObject where the query expects a list or an object, such as a filter value or a measure in compact form. Use asString where it expects text, such as a color or a label.
- q: Do you need a serialization function at the end of a binding?
  a: Yes. The selection function picks the data, and the last function gives it the form that the query or widget property expects.
---
The last part of a binding decides the form of the data.

- `asString()` turns the data into text in double quotes. Use it where the file has text, such as a color.
- `asObject()` passes the data on without changing it. Use it where the file has a list, such as groups or filter values.

These two are the most common ones in compact form queries. SAQL queries have their own set, such as `asRange`, `asProjection` and `asGrouping`.

The shape depends on the selection function too:

- `cell` gives one value.
- `column` gives a list.
- `row` gives a list that contains lists.

Before you replace part of the JSON, look at what is there now and count the square brackets. A measure in compact form has a list inside a list. A background color is only text. If your binding returns a different shape, the widget can show an error.
