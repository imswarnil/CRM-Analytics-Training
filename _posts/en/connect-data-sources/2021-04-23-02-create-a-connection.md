---
title: "Connect Data Sources in CRM Analytics"
description: "Link two datasets on a field they share, such as industry, so a click in one chart also filters the other. You need one connection for each field."
lang: en
section: connect-data-sources
number: 2
slug: create-a-connection
nav: "Create a connection"
icon: cable
permalink: /en/connect-data-sources/create-a-connection/
video: "ohWr_sTvH3c"
start: 231
end: 364
moments:
  - at: 231
    label: "Open Connect Data Sources"
  - at: 249
    label: "Match industry with industry"
  - at: 279
    label: "Test the connection"
  - at: 300
    label: "Each field needs its own connection"
  - at: 338
    label: "Why shared fields matter"
questions:
  - q: "How do you make a click filter charts from another dataset without code?"
    a: "In edit mode, open Connect Data Sources and create a connection between the matching fields of the two datasets. Then selections on that field filter both."
  - q: "You connected two datasets on industry, but a click on an opportunity name does nothing. Why?"
    a: "A connection covers only the field you chose. Create a second one that matches opportunity name in both datasets."
  - q: "A connection exists, but the second chart goes empty after a click. What could be wrong?"
    a: "The values do not match exactly, for example different spelling or labels, or there is no matching data. Compare the values of the field in both datasets."
---
**Connect Data Sources** tells the dashboard that a field in one dataset means the same as a field in another.

1. In edit mode, open the dashboard menu and choose **Connect Data Sources**.
2. Create a new connection and name it after the field, for example Industry.
3. Choose the first dataset and its industry field.
4. Choose the second dataset and its industry field. The order does not matter, and you can add more datasets.
5. Save, close and test in view mode.

Click Energy and the product chart now changes too.

Then click an opportunity name, and the product chart stays still. Each field needs its own connection. Go back and create one for opportunity name, and do the same for every other field that users click.

This works because the product dataset already contains the account and opportunity fields. If a field is missing on one side, there is nothing to connect, and you have to add it in the recipe first.
