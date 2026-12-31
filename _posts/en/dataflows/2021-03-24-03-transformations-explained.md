---
title: "Dataflow transformations explained simply"
description: "What each dataflow node does: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update and register, and when to use them."
lang: en
section: dataflows
number: 3
slug: transformations-explained
nav: "All transformations"
icon: shapes
permalink: /en/dataflows/transformations-explained/
video: "fiVVRLc58Yw"
start: 423
end: 704
moments:
  - at: 423
    label: "Dataset builder"
  - at: 449
    label: "sfdcDigest reads a Salesforce object"
  - at: 550
    label: "Edgemart loads a finished dataset"
  - at: 570
    label: "Append and augment"
  - at: 616
    label: "Two ways to compute a field"
  - at: 645
    label: "Flatten, filter, slice, update, register"
questions:
  - q: "What is the difference between append and augment?"
    a: "Append puts the rows of one source under the rows of another. Augment is a lookup: it keeps the rows of the left source and adds columns from the right one by a key."
  - q: "In an augment of opportunities with accounts, which one is the left source?"
    a: "Opportunities. The left source sets the rows you keep, and the account fields are looked up from the right."
  - q: "When do you need an edgemart node?"
    a: "When the dataflow has to read a dataset that already exists, such as one made from a CSV file or by another dataflow."
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
  - title: "Trailhead: Study Up on the Data Layer"
    url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Read data**
- `sfdcDigest` reads fields from a Salesforce object.
- `digest` reads an object synced from an outside connection.
- `edgemart` loads a dataset that already exists, for example a CSV upload.

**Combine**
- `append` stacks rows.
- `augment` looks up extra columns by a key. Keep the detailed records on the left, so opportunities are left and accounts are right.

**Change**
- `computeExpression` makes a field from values in the same row.
- `computeRelative` makes a field from other rows, such as the previous one.
- `dim2mea` turns a dimension into a measure.
- `flatten` writes a hierarchy into one row.
- `filter` keeps some rows, `sliceDataset` drops or keeps columns, and `update` replaces values by a lookup.

**Save**
- `sfdcRegister` writes the result as a dataset.

The dataset builder is a shortcut that writes the digest, augment and register nodes for you. If you build by hand, do not forget the register node. Without it the work is done in memory and then lost.
