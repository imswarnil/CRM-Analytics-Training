---
title: "Dataflow editor: a quick tour"
description: "Open the dataflow editor from Data Manager, search for a node on a crowded canvas, and learn which dataflows are already in your org and who created them."
lang: en
section: dataflows
number: 2
slug: tour-of-the-editor
nav: "Tour of the editor"
icon: scan-search
permalink: /en/dataflows/tour-of-the-editor/
video: "fiVVRLc58Yw"
start: 205
end: 423
moments:
  - at: 205
    label: "Find your dataflows in Data Manager"
  - at: 231
    label: "The transformation buttons"
  - at: 261
    label: "Work with more than one dataflow"
  - at: 301
    label: "The three fields we will add"
  - at: 392
    label: "Search for a node on the canvas"
questions:
  - q: "You open a dataflow with 150 nodes. How do you find the part that builds one dataset?"
    a: "Search for the register node by the dataset name, then follow its source back node by node. That shows every step that feeds the dataset."
  - q: "Why does an org have dataflows that nobody on the team built?"
    a: "Each org starts with a default Salesforce dataflow, and apps made from a template, such as Sales Analytics, bring their own."
links:
  - title: "Trailhead: Extract Salesforce Data into CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Dataflows live in Data Manager, next to the recipes. In most orgs you will see three kinds: the default Salesforce dataflow, one for each installed template app, and those your team made. With data sync on, you can have several, and you pick which one a new dataset belongs to.

Click a dataflow and you get a canvas. Every box is a node that does one thing, and the arrows show the order. The buttons along the top add new nodes.

A real dataflow can be very wide. Do not drag around looking for things. Type part of the node name in the search box and the canvas moves to it.

The next exercises add three fields to an opportunity dataset:

1. A stage name with a number in front, so stages sort in sales order.
2. The age of each opportunity in days.
3. The date and time of the run, so a dashboard can show how fresh its data is.
