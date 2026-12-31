---
title: "Copy a dashboard to another org with JSON"
description: "Move a dashboard to another org by hand: load the dataset, find its new ID, replace the old ID in the JSON and paste the file into a blank dashboard."
lang: en
section: bindings
number: 6
slug: how-to-copy-a-dashboard-to-another-org
nav: "Copy a dashboard"
icon: copy
permalink: /en/bindings/how-to-copy-a-dashboard-to-another-org/
video: "cTMxqvR6Txc"
start: 0
end: 306
moments:
  - at: 0
    label: "The plan in short"
  - at: 54
    label: "Create the dataset from a CSV file"
  - at: 120
    label: "Why the dataset ID is a problem"
  - at: 148
    label: "Find the ID in your own org"
  - at: 205
    label: "Replace the old ID everywhere"
  - at: 268
    label: "Paste it into a blank dashboard"
questions:
  - q: "A pasted dashboard shows errors on every widget. What do you check first?"
    a: "Check the dataset ID and name in the JSON. The ID is different in each org, so the old one points to nothing."
  - q: "How do you find the ID of a dataset for the dashboard JSON?"
    a: "Make a small query on that dataset in any dashboard and open the JSON. The datasets section at the bottom shows the name and the ID."
snippets:
  - title: "What you search for in the file"
    lang: json
    code: |
      "datasets": [
        {
          "id": "0FbXX0000000001CAA",
          "label": "Sample Data Bindings 101",
          "name": "Sample_Data_Bindings_101"
        }
      ]
---
The practice dashboard for bindings comes from another org. You can bring it into yours by hand.

1. Create the dataset from the CSV file. Keep the suggested name, so only the ID will be different.
2. Open the dashboard file in a JSON editor. 
3. In your org, make a blank dashboard, add one query on the new dataset and open its JSON.
4. Copy the dataset ID from the bottom of that file.
5. In the editor, replace every copy of the old ID with the new one. Search again to check that none is left.
6. Copy the whole file, paste it over the JSON of your blank dashboard and choose Done.

An ID is made by each org, and it appears in every query. That is why one forgotten copy gives you one broken widget.

This is fine for practice or a single dashboard. For real releases, use change sets or another deployment tool, so nothing depends on copy and paste.
