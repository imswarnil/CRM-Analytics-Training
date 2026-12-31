---
title: Run a dataflow and fix a failed first run
nav: Run and fix a dataflow
description: Follow the dataflow job in Data Manager, fix the first-run error that appears when synced objects are still empty, and schedule in order.
lang: en
section: datasets
number: 7
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/en/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1442.1
end: 1697.5
moments:
- at: 1442
  label: Watch the job
- at: 1474
  label: Fix the first-run error
- at: 1589
  label: Find the new dataset
- at: 1671
  label: Which job runs first
questions:
- q: A dataflow fails because an object has not been synced. What do you do?
  a: Run data sync for that object from the connection in Data Manager, wait until it finishes, then start the dataflow again.
- q: In what order should you schedule the jobs?
  a: Sync first, then the recipes or dataflows that build base datasets, then the ones that combine those datasets.
---
After you create a dataset in the builder, a dataflow job builds it. Watch that job in the monitor in Data Manager.

**Did the first run fail?** In a new practice org the default dataflow may ask for objects that were never synced. Go to the connection in Data Manager, open its menu and run the sync by hand. (The video calls this area Connect.) Then start the dataflow again.

After success, go back to Analytics Studio, refresh the page or search for the name, and the dataset appears.

The dataset builder is a good start while you are new to the product. It shows you how objects relate, and the object you pick first follows from what the dataset is about.

When you schedule all this, think in order: sync, then base datasets, then anything built on top of them. A job that starts too early works with yesterday's rows.
