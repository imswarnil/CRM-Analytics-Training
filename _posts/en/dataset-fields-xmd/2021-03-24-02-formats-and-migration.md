---
title: "XMD in practice: compare tables and migration"
nav: "Formats and moving it"
description: "Why a format in the XMD may not reach a compare table, and how to take labels, colors and formats along when you move a dataset to another org."
lang: en
section: dataset-fields-xmd
number: 2
slug: formats-and-migration
icon: file-up
permalink: /en/dataset-fields-xmd/formats-and-migration/
video: "JVyC97f0FKE"
start: 62
end: 128
moments:
  - at: 62
    label: "A format that is ignored"
  - at: 82
    label: "The compare table wins"
  - at: 94
    label: "Take the file to the new org"
  - at: 106
    label: "Check the release notes"
questions:
  - q: "You set a percent format in the XMD but the compare table shows something else. Why?"
    a: "The column in a compare table has a format of its own, and that one is used. Change it in the compare table."
  - q: "Labels and colors are missing after you deploy a dataset's assets to production. What do you do?"
    a: "Download the XMD of the source dataset and upload it to the dataset in production, or set it through the API. Check it again after the next dataflow run."
  - q: "Why can the Metadata API return an empty XMD file?"
    a: "Because the XMD was changed in the UI or through the REST API. A retrieve returns the content only if the file was last deployed with the Metadata API."
links:
  - title: "Salesforce Developers: packaging considerations for XMD"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Two cases where the XMD surprises people.

**A format that does nothing.** You add a calculated column such as `POP` to a compare table, then define a format for `POP` in the XMD. The table does not change. A column in a compare table has its own format menu, and that choice wins. Set it there. Use the XMD for formats that should apply everywhere else.

**A dataset in a new org.** Rows are not deployed. You run the recipe or dataflow there, and the dataset can arrive without your labels and colors. Change sets can help, but check the result:

1. Download the XMD from the edit page of the old dataset.
2. Upload it on the edit page of the new one.
3. Open a chart and look at labels, colors and number formats.

Field names must match in both datasets.

Do not rely on a metadata retrieve as your backup. If the settings were made on screen, the file it returns can be empty. Keep a copy.
