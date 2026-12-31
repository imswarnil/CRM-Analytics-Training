---
title: "Upload a CSV file"
nav: "Upload a CSV file"
description: "Turn a CSV file into a dataset in a few clicks, correct a number that should be text, and learn how repeated uploads can be automated."
lang: en
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: /en/datasets/how-to-upload-a-csv-file/
video: "-0mp2mUjyVI"
start: 398
end: 699
moments:
  - at: 398
    label: "The sample file"
  - at: 454
    label: "Start the upload"
  - at: 496
    label: "The schema file"
  - at: 523
    label: "Change a measure to a dimension"
  - at: 625
    label: "Automate repeated uploads"
questions:
  - q: "You upload a CSV and the zip code becomes a measure. What do you do?"
    a: "Change the field to a dimension on the preview screen before you finish the upload. As a number it can lose leading zeros, and adding zip codes together means nothing."
  - q: "What is the metadata file in a CSV upload for?"
    a: "It is a JSON file that describes each column: its name, type, date format and options such as multiple values in one field. Edit it when the upload screen does not offer the setting you need."
  - q: "How would you automate a daily CSV load?"
    a: "Use an ETL tool or a script that calls the External Data API. Dataset Utils, an open source tool on GitHub, can also load files but is not officially supported."
snippets:
  - title: "Mark a column as multi-value in the metadata file"
    lang: json
    code: |
      {
        "fullyQualifiedName": "Partners.Regions",
        "name": "Regions",
        "label": "Regions",
        "type": "Text",
        "isMultiValue": true,
        "multiValueSeparator": ";"
      }
links:
  - title: "GitHub: Analytics Cloud Dataset Utils"
    url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
A CSV upload is the quickest way to get outside data in, for example invoice amounts exported from a finance system.

1. In Analytics Studio, choose **Create**, then **Dataset**, then **CSV File**.
2. Pick the file, name the dataset and choose the app that will hold it.
3. Check the preview. Each column is a dimension, a measure or a date.
4. Correct any wrong guess, then upload.

Step 3 is the one people rush. A zip code looks like a number, so it may arrive as a measure. You want to group by it, not add it up, so switch it to a dimension.

Some settings are not on the screen, such as a column that holds several values. For those, download the schema file, edit it and upload it again with the data.

An upload happens once. No recipe or dataflow stands behind it, so nothing refreshes it. If the file arrives every day, automate the load. Dataset Utils can do it, but has no official support.
