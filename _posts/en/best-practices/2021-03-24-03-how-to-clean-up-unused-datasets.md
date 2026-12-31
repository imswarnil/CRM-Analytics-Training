---
title: "Clean up unused datasets and dataflow nodes"
nav: "Clean up the data jobs"
description: "Old datasets keep running in your dataflows and cost time and rows. Find the ones nobody queries, back up the file, then remove their nodes."
lang: en
section: best-practices
number: 3
slug: how-to-clean-up-unused-datasets
icon: trash-2
permalink: /en/best-practices/how-to-clean-up-unused-datasets/
video: "U0hTmWpG_1g"
start: 228
end: 334
moments:
  - at: 228
    label: "Use more than one data job"
  - at: 254
    label: "Old nodes still run"
  - at: 266
    label: "Find datasets nobody uses"
  - at: 292
    label: "One clear purpose per dataset"
  - at: 321
    label: "Know the limits"
questions:
  - q: "Your nightly dataflow takes three hours. Where do you look first?"
    a: "In the job details in the monitor, to see which nodes take longest. Then remove nodes for unused datasets, drop fields nobody needs and split the rest into separate jobs."
  - q: "You delete a dataset, and the next day it is back. Why?"
    a: "The recipe or dataflow still writes it. Remove the output or register node from the job first, then delete the dataset."
---
In the first months of a project you create many datasets to try things. Later you use five of them, and the other fifteen still run every night. They take time, and their rows count towards your limit.

A cleanup looks like this:

1. In Data Manager, open the list of datasets and look at when each one was last queried.
2. Write down those that nobody has used for a long time.
3. Ask the owners. A report for the end of the year may look unused in June.
4. Download the dataflow as a backup.
5. Find the nodes that build those datasets and remove them.
6. Run the job and compare the time.

Remove the node, not only the dataset. If the node stays, the next run creates the dataset again.

Use several smaller jobs, so each can have its own schedule. Decide what each dataset is about. Put the common keys, such as the account Id, in all of them, so a dashboard can connect them.
