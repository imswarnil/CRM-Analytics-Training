---
title: "Rename dataset fields and set colors in a lens"
nav: "Labels, colors, columns"
description: "Use the Fields panel to rename fields, choose default table columns and give values fixed colors, so each new chart starts with the right settings."
lang: en
section: explore-data
number: 4
slug: how-to-rename-fields-and-set-colors
icon: tags
permalink: /en/explore-data/how-to-rename-fields-and-set-colors/
video: "G3NLtd5A1VM"
start: 457
end: 733
moments:
  - at: 457
    label: "What the Fields panel changes"
  - at: 505
    label: "The changes to make"
  - at: 545
    label: "Set default columns"
  - at: 587
    label: "Rename dimensions"
  - at: 640
    label: "Give a value its own color"
  - at: 682
    label: "Do not rename values here"
questions:
  - q: "How do you change a field label for all new charts at once?"
    a: "Open the dataset in a lens, choose Fields, edit the label and save. It is stored with the dataset, so new charts and other builders get it too."
  - q: "Users want the value Customer to read Client. Where do you change it?"
    a: "In the recipe, as a new or changed field. A new label in the Fields panel changes only the display, so filters and SAQL still use Customer and people get confused."
---
A new dataset has labels like `AccountId.Name`. The **Fields** panel in a lens lets you repair that for everybody, because the settings belong to the dataset and not to your chart.

Three changes are worth making straight away:

1. **Default columns.** Choose the four or five fields people want in a values table, such as account, opportunity, owner and amount.
2. **Labels.** Change `AccountId.Name` to "Account Name" and `OwnerId.Name` to "Rep Name".
3. **Colors.** Open a dimension, edit its values and give each important one a fixed color. "Customer" is then the same green in every chart.

You need permission to edit the dataset for this.

The same screen also lets you rename a value, for example Customer to Client. Avoid it. The data keeps the old word, so a filter or a query still says Customer while the chart says Client. Change values in the recipe.

Do all this once, before the first dashboard. Later you would be cleaning up chart by chart.
