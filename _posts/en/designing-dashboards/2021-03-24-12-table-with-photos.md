---
title: "Show images in a CRM Analytics table widget"
nav: "Table with photos"
description: "Add a values table, include a field with an image URL and show it as a picture. Works for owner photos or products, with tips for column names."
lang: en
section: designing-dashboards
number: 12
slug: table-with-photos
icon: image
permalink: /en/designing-dashboards/table-with-photos/
video: "947dd51bXE4"
start: 374
end: 565
moments:
  - at: 374
    label: "Add a values table"
  - at: 413
    label: "Default columns and one more"
  - at: 454
    label: "Fit the table to the widget"
  - at: 479
    label: "Show the data as an image"
  - at: 518
    label: "Rename the photo column"
  - at: 531
    label: "Edit dataset fields in the lens"
questions:
  - q: "How do you show product pictures in a dashboard table?"
    a: "Bring a field with the image URL into the dataset, add it to a values table, and set that column to show its data as an image."
  - q: "You want to change a field label for the whole dataset but the dashboard only lets you copy the API name. Why?"
    a: "The query editor in a dashboard does not edit dataset fields. Open the dataset in a lens and use the Fields panel there, with permission to edit the dataset."
---
A values table lists single records, so people can check what is behind a chart.

1. Create a query named "Details" and switch it to a values table. It starts with the default columns set for the dataset.
2. Add the field with the owner's photo. It holds a web address, not a picture.
3. Press Done, then drag a table widget onto the canvas and drop the query on it.
4. In the properties, set the spacing so the data fits the widget, and choose the dark theme.
5. Open the column settings, select the photo field and choose to show its data as an image.
6. Rename the column from something like `OwnerId.SmallPhotoUrl` to "Photo".

This also works for product pictures.

The query editor looks like a lens, but it is not one. In a lens the Fields panel lets you change labels and formats for the dataset. In the dashboard, the same place only lets you copy the API name.
