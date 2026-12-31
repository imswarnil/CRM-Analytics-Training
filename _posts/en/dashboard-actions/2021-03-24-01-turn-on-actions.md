---
title: "Turn on actions for a CRM Analytics dataset"
description: "Actions let users open or update a Salesforce record from a dashboard. You set them once on the dataset, and every lens and dashboard on it can use them."
lang: en
section: dashboard-actions
number: 1
slug: turn-on-actions
nav: "Turn on actions"
icon: mouse-pointer-click
permalink: /en/dashboard-actions/turn-on-actions/
video: "vr5qqwdUbac"
start: 3
end: 167
moments:
  - at: 3
    label: "What an action gives the user"
  - at: 44
    label: "Which fields need a menu"
  - at: 87
    label: "Find the dataset behind the dashboard"
  - at: 114
    label: "What the dataset page shows"
  - at: 138
    label: "Open Configure Actions"
questions:
  - q: "Where do you configure actions, on the dashboard or on the dataset?"
    a: "On the dataset, for a chosen field. Every lens and dashboard that shows this field from the dataset then has the menu."
  - q: "What do you need to know before you set up an action?"
    a: "Which field the user will click, which Salesforce object it should open, and which field in the dataset holds that record's ID."
---
A dashboard shows a problem, and the user wants to fix it. Without actions they copy the account name, go to Salesforce and search. With actions, a small menu next to the name opens the record.

You set this up on the **dataset**, not on the dashboard. Do it once and the menu appears in every lens and dashboard that shows the field from that dataset.

First decide which fields need it. Ask users, or look at the tables they use most. Account name and opportunity name are the usual ones.

1. Check which dataset the dashboard uses.
2. In Analytics Studio, find it, open its menu and choose **Edit**.
3. The page shows the API name, where the data comes from, where it is used, and its security.
4. Press **Configure Actions**.

If a dashboard uses two datasets, each needs its own setup. Make this the last step each time you create a dataset, after you set the field labels and formats.
