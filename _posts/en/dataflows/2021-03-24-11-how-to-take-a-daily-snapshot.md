---
title: "Snapshot a dataset every day with a dataflow"
description: "Salesforce shows only today's values. Use a separate scheduled dataflow that appends the daily dataset to a trended one, so you can report on history."
lang: en
section: dataflows
number: 11
slug: how-to-take-a-daily-snapshot
nav: "Daily dataset snapshots"
icon: camera
permalink: /en/dataflows/how-to-take-a-daily-snapshot/
video: "RMf50gmKnng"
start: 579
end: 926
moments:
  - at: 579
    label: "The idea and the easier option"
  - at: 624
    label: "Why use a separate dataflow"
  - at: 667
    label: "First run: copy the dataset once"
  - at: 771
    label: "Load the trended dataset"
  - at: 799
    label: "Append today's rows to the history"
  - at: 839
    label: "Update, schedule, do not run"
  - at: 909
    label: "The snapshot template app"
questions:
  - q: "How would you show how the pipeline looked on the first day of each month?"
    a: "Save a snapshot of the pipeline on a schedule, with the date on every row, and append it to a history dataset. Then group the chart by snapshot date."
  - q: "Why should a snapshot dataflow be separate from the main one?"
    a: "The main dataflow may run many times a day, and each run would add another copy. A separate one runs only as often as you want a snapshot."
  - q: "What risk do you watch with daily snapshots?"
    a: "Row count. A dataset of 100,000 rows saved daily becomes more than 36 million rows in a year. Keep only the fields and rows you need, or save weekly."
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
A dataset is replaced on every run, so yesterday is gone. To see a trend, you must save a copy each day.

**Set it up once**
1. Create a new dataflow only for snapshots.
2. Load the daily dataset with an edgemart node and register it under a new name, such as "Pipeline Trended". Run it. This creates the history dataset.

**Then change it**
3. Add a second edgemart node that loads the history dataset.
4. Append the daily rows to the history.
5. Point the register node to the append, so the result is saved over the history.
6. Update and schedule it. Do not run it now, or today is saved twice.

The history grows by one full copy each time.

Add a snapshot date field to the daily rows. Without it you cannot tell the copies apart.

There is also a snapshot template app under Create App that builds this for you. Try it first.
