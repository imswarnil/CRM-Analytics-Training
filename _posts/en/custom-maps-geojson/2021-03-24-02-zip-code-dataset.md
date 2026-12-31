---
title: "Load zip codes as a dimension for a map"
nav: "Zip codes as dimension"
description: "Upload a CSV for a custom map and change the zip code from measure to dimension. Without that change you cannot group the map by zip code."
lang: en
section: custom-maps-geojson
number: 2
slug: zip-code-dataset
icon: hash
permalink: /en/custom-maps-geojson/zip-code-dataset/
video: "vE_KkxSHG7I"
start: 135
end: 265
moments:
  - at: 152
    label: "Create a dataset from a CSV file"
  - at: 207
    label: "Zip code arrives as a measure"
  - at: 219
    label: "Change it to a dimension"
  - at: 244
    label: "Follow the upload in the monitor"
questions:
  - q: "Why should a zip code be a dimension and not a measure?"
    a: "You group by a zip code and never add zip codes together. As text it also keeps a zero at the start, which a number would lose."
  - q: "After a CSV upload, a field you want to group by is missing from the group list. Why?"
    a: "It was probably read as a measure because it holds only digits. Change its field type to dimension during the upload and load the file again."
---
A map needs two things: the shapes and the data. This part prepares the data.

1. In Analytics Studio choose **Create**, then **Dataset**, then **CSV File**.
2. Select the file, here a list of Los Angeles zip codes with some numbers such as wages, and go to the next step.
3. Give the dataset a name.
4. In the field preview, click the zip code column. It was read as a measure, because it contains only digits.
5. Change its **Field Type** to **Dimension**.
6. Upload the file and follow the job in the monitor of Data Manager.

Step 5 is the one people miss. A measure is something you add up. The sum of two zip codes means nothing, and a measure cannot be the group that connects rows to shapes on the map.

The same rule fits store numbers, account numbers and phone numbers. If you would never calculate with it, make it a dimension.
