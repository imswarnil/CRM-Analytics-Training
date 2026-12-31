---
title: "Run a dataflow and fix a failed first run"
nav: "Run and fix a dataflow"
description: "Follow the dataflow job in Data Manager, add a field you forgot, and fix the first-run error that appears when synced objects are still empty."
lang: en
section: creating-datasets
number: 6
slug: run-dataflow
icon: circle-play
permalink: /en/creating-datasets/run-dataflow/
video: "-0mp2mUjyVI"
start: 1309
end: 1697
moments:
  - at: 1309
    label: "What runs when you create it"
  - at: 1369
    label: "Add a forgotten field"
  - at: 1435
    label: "Watch the job"
  - at: 1474
    label: "Fix the first-run error"
  - at: 1584
    label: "Find the new dataset"
  - at: 1671
    label: "Which job runs first"
questions:
  - q: "A dataflow fails because an object has not been synced. What do you do?"
    a: "Run data sync for that object from the connection in Data Manager, wait until it finishes, then start the dataflow again."
  - q: "You add a field to a dataflow's digest node but it is missing from the dataset. Why?"
    a: "Either the change was not passed on to the later nodes, or the dataflow was not updated and run again. A dataset changes only after a successful run."
  - q: "In what order should you schedule the jobs?"
    a: "Sync first, then the recipes or dataflows that build base datasets, then the ones that combine those datasets."
---
Creating a dataset in the builder starts its dataflow. The whole dataflow runs, not only your part, so a shared one can take longer than you expect.

**Forgot a field?** Open the dataflow and find the node that reads the object. Add the field, save, and agree when it offers to pass the field on to the later nodes. Then update the dataflow and run it again. Skipping that last run is why many "missing" fields are missing.

**Did the first run fail?** In a new practice org the dataflow may ask for objects that were never synced. Go to the connection in Data Manager, open its menu and run the sync by hand. (The video calls this area Connect.) Then start the dataflow again.

Follow both jobs in the monitor. After success, refresh Analytics Studio and the dataset appears.

When you schedule all this, think in order: sync, then base datasets, then anything built on top of them. A job that starts too early works with yesterday's rows.
