---
title: "Dataset builder, step by step"
nav: "Use the dataset builder"
description: "Build an opportunity dataset with account and owner details in the dataset builder: choose the dataflow, add relationships and pick the fields."
lang: en
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: /en/datasets/how-to-use-the-dataset-builder/
video: "-0mp2mUjyVI"
start: 942
end: 1309
moments:
  - at: 942
    label: "Start from Salesforce data"
  - at: 974
    label: "Choose the dataflow"
  - at: 1044
    label: "Begin with Opportunity"
  - at: 1075
    label: "Add Account and Owner"
  - at: 1113
    label: "What happens if you start with Account"
  - at: 1192
    label: "Pick the fields"
questions:
  - q: "After you use the dataset builder, where are its steps stored?"
    a: "In the dataflow you chose at the start, as nodes that extract each object, augment the related fields and register the dataset."
  - q: "Why does Account not offer Opportunity as a relationship in the dataset builder?"
    a: "The builder follows lookups from child to parent. Opportunity points to Account, so you can go from Opportunity to Account but not the other way."
---
Here is the path to a first opportunity dataset:

1. Choose **Create**, **Dataset**, then **Salesforce Data**.
2. Name it and choose a dataflow. The default one works for practice. In a real org, use one you know the schedule of.
3. Select **Opportunity** as the first object.
4. Use the plus sign on its node, open the relationships and join **Account** and the **Owner** user.
5. Use the plus sign on each node again to add fields: amount, stage, dates and name from the opportunity, name, type and industry from the account, full name and photo from the user.
6. Choose **Next**, pick the app and create the dataset.

The builder read the join keys from Salesforce.

Each row is still one opportunity, because every opportunity has a single account and a single owner. Try the same with Account first and Opportunity does not even appear in the list.

Check your fields before you press Next. You cannot return to this screen afterwards; later changes are made in the dataflow.
