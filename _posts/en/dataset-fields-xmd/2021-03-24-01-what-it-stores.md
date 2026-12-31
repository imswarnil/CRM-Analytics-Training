---
title: "What is an XMD file in CRM Analytics?"
nav: "What the XMD stores"
description: "The XMD file keeps the labels, colors, number formats and default columns of one dataset. See how the Fields panel in a lens changes it for you."
lang: en
section: dataset-fields-xmd
number: 1
slug: what-it-stores
icon: file-json
permalink: /en/dataset-fields-xmd/what-it-stores/
video: "JVyC97f0FKE"
start: 3
end: 62
moments:
  - at: 3
    label: "One XMD for every dataset"
  - at: 16
    label: "Edit it through the Fields panel"
  - at: 28
    label: "The permission you need"
  - at: 42
    label: "Labels, colors and formats"
questions:
  - q: "Do you have to write JSON to change the XMD of a dataset?"
    a: "Rarely. The Fields panel in a lens covers most of it. You edit the file for the rest, such as hiding a field from the field list."
  - q: "You upload an XMD file with only one new label. What happens to the other settings?"
    a: "They are lost. An upload replaces all customizations of the dataset, so download the current file, change it and upload the whole file."
  - q: "Is hiding a field in the XMD a way to protect it?"
    a: "No. It only disappears from the field list. People can still use it in SAQL, in dashboard JSON or through the API."
snippets:
  - title: "Label and currency format for one measure"
    lang: json
    code: |
      "measures": [
        {
          "field": "Amount",
          "label": "Amount (USD)",
          "format": {
            "customFormat": "[\"$#,###,###.##\",1]"
          },
          "showInExplorer": true
        }
      ]
links:
  - title: "Salesforce Developers: configure the XMD for a dataset"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
  - title: "Salesforce Developers: format fields and values"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD means extended metadata. Each dataset has its own XMD file, a JSON file that says how its fields look. The data itself does not change.

It stores:

- labels for fields and values
- colors for values, such as green for Closed Won
- number formats, also for measures that you calculate in a query
- the default columns of a values table

You do not need to open the file for this. Explore the dataset in a lens, open **Fields** and make the change. CRM Analytics writes it to the XMD. The query editor inside a dashboard does not offer this, so go to the lens.

For everything else, open the edit page of the dataset, download the XMD, change it in a text editor and upload it. You need the permission to edit dataflows or to upload external data.

An upload replaces the whole file. If your version is not valid, the formatting goes back to the defaults. Keep a copy of the last good one.
