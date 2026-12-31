---
title: Add a missing field to a dataset built by a dataflow
nav: Add a forgotten field
description: Forgot a field in the dataset builder? Edit the digest node in the dataflow, pass the field on to the register node, then update and run again.
lang: en
section: datasets
number: 6
slug: how-to-add-a-field-to-a-dataflow
icon: circle-plus
permalink: "/en/datasets/how-to-add-a-field-to-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309.0
end: 1442.2
moments:
- at: 1309
  label: What runs when you create it
- at: 1369
  label: Add a forgotten field
- at: 1385
  label: Pass the field on and run again
questions:
- q: You add a field to a dataflow's digest node but it is missing from the dataset. Why?
  a: Either the change was not passed on to the later nodes, or the dataflow was not updated and run again. A dataset changes only after a successful run.
- q: You create a dataset in the builder on a shared dataflow. What runs?
  a: The whole dataflow, not only your new nodes. It can take longer than you expect, so you may prefer your own dataflow while you test.
---
The dataset builder cannot take you back to its field screen. To add a field later, you edit the dataflow it wrote to.

1. Open the dataflow and find the digest node that reads the object, for example Account.
2. Open **Select Fields**, tick the missing field and save.
3. When it asks whether to propagate the field, agree. The field then reaches the register node at the end.
4. Update the dataflow.
5. Run it again. The dataset changes only after this run.

To find your nodes, search for the name of your register node, then go back to its digest nodes.

Remember that creating a dataset in the builder starts the whole dataflow. If it is a shared one, everything in it runs. Later you may want your own dataflow for development and testing.
