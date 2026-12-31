---
title: Run data sync once before your first Einstein exercise
nav: Run data sync once
description: In a practice org, run data sync once in Data Manager so the Daily Sales object has data in CRM Analytics before you create a dataset from it.
lang: en
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/en/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: A step for practice orgs
- at: 104
  label: Log in and open Analytics Studio
- at: 123
  label: Open Data Manager
- at: 140
  label: Check the Daily Sales object
- at: 154
  label: Run the sync now
questions:
- q: What does a data sync do in CRM Analytics?
  a: It copies data from Salesforce objects into CRM Analytics. Recipes and dataflows can then use the synced copy.
- q: An object is in the connection but has no data in CRM Analytics. What do you check?
  a: Check whether the sync has ever run for it. If not, run the connection and wait until the job is finished.
---
This step matters in a new practice org. The custom object **Daily Sales** and its records are already there, but CRM Analytics may not have copied them yet.

1. Log in at login.salesforce.com with your practice org user.
2. Open Analytics Studio and go to **Data Manager**.
3. Look at the connection and find the Daily Sales object. Check whether it has ever run.
4. If not, run the whole connection now. It syncs all the objects in it.

You only need to do this once for this exercise, and only if you have not run it for an earlier one, such as dashboards or datasets. The sync can run in the background while you look at the records in Salesforce.

If you skip it, the object can look empty when you build the dataset. Screens have changed since 2021, so the names in Data Manager may differ a little.
