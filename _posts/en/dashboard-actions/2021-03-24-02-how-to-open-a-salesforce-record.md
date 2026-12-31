---
title: "Open a Salesforce record from a dashboard"
description: "Set an action on opportunity name: choose the object, the dataset field with the record ID, and whether users can open the record or run quick actions."
lang: en
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: "Open a record"
icon: external-link
permalink: /en/dashboard-actions/how-to-open-a-salesforce-record/
video: "vr5qqwdUbac"
start: 167
end: 283
moments:
  - at: 167
    label: "Choose the field users click"
  - at: 183
    label: "Choose the object to open"
  - at: 197
    label: "The dataset must hold the record ID"
  - at: 223
    label: "Display fields"
  - at: 247
    label: "Open the record or run quick actions"
questions:
  - q: "An action opens nothing or the wrong record. What do you check first?"
    a: "Check the record ID field in the action setup. It must hold the ID of the object you chose, such as Opportunity ID for Opportunity."
  - q: "Can a user edit a record through a dashboard action without access to it?"
    a: "No. The action runs with the user's own Salesforce access. If they cannot open or edit the record in Salesforce, the action does not change that."
snippets:
  - title: "Settings for opportunity name"
    lang: text
    code: |
      Dataset field:              Opportunity Name
      Salesforce object:          Opportunity
      Record ID field:            Opportunity ID
      Display fields:             Opportunity Name
      Open Salesforce record:     on
      Perform Salesforce actions: all actions
---
The goal: whenever someone sees an opportunity name, they can go to that opportunity.

In **Configure Actions**, choose the field Name and fill in the panel:

1. **Salesforce object**: the record type you want to open, here Opportunity.
2. **Record ID field**: the field in the dataset that holds that record's ID, here Opportunity ID.
3. **Display fields**: what to show if the user has to choose between several records. One name leads to one opportunity here, so the name alone is enough.
4. **Open Salesforce record**: switch it on.
5. **Perform Salesforce actions**: allow all quick actions of the object, or pick a few.

There are also options for records in several orgs and for a custom URL with values from the row.

Most failures come from the ID. If the recipe dropped Opportunity ID to save space, the action has nothing to open. Keep the ID field in the dataset even if no chart shows it.
