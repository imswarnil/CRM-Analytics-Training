---
title: "Dashboard action that lists several records"
description: "Click an account name and choose one of its opportunities. Display fields tell the records apart. Save, refresh the dashboard and test both cases."
lang: en
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: "Pick from many records"
icon: list
permalink: /en/dashboard-actions/how-to-list-several-records/
video: "vr5qqwdUbac"
start: 283
end: 455
moments:
  - at: 283
    label: "From an account to its opportunities"
  - at: 312
    label: "Same ID rule, more display fields"
  - at: 341
    label: "Save and refresh"
  - at: 356
    label: "Test the opportunity menu"
  - at: 402
    label: "One match or many"
questions:
  - q: "What are display fields for in an action?"
    a: "When one value matches several records, the user gets a list to choose from. Display fields are the columns of that list, so pick ones that tell the records apart, such as name and owner."
  - q: "You saved an action but the dashboard shows no menu. What do you try?"
    a: "Reload the dashboard, because it still has the old dataset settings. Then check that the widget uses that dataset and field, and that you are in view mode."
---
An action does not have to open the record that was clicked. Here a click on an account name leads to that account's **opportunities**.

1. In **Configure Actions**, add the field Account Name.
2. Choose Opportunity as the object and Opportunity ID as the record ID. The ID always belongs to the object you want to open, not to the field that was clicked.
3. Add three display fields: account name, opportunity name and owner.
4. Allow opening the record and the quick actions, then save.
5. Close the dataset and refresh the dashboard, or you will not see the change.

Now test both cases. An account with one opportunity opens it directly, with no list. An account with two shows a small window with your display fields, and the user picks one.

If you show only the account name there, every line looks the same and nobody can choose.

The same menu runs quick actions, such as creating a case.
