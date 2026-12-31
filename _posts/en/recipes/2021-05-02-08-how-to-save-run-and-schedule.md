---
title: "Save, run and schedule a recipe"
nav: "Run and schedule"
description: "A recipe creates nothing until it has an output node and has run. Add the output, use Save and Run, follow it in Monitor and set a schedule."
lang: en
section: recipes
number: 8
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: /en/recipes/how-to-save-run-and-schedule/
video: "RwAjt3m4uBU"
start: 1591
end: 1690
moments:
  - at: 1591
    label: "Add the output node"
  - at: 1625
    label: "Save and Run"
  - at: 1637
    label: "Follow the job in Monitor"
  - at: 1664
    label: "Schedule it from the recipe menu"
questions:
  - q: "What is the difference between Save and Save and Run?"
    a: "Save stores the steps only. Save and Run also starts the job, and that job creates or replaces the dataset."
  - q: "A recipe was changed yesterday but the dashboard looks the same. What do you check?"
    a: "Check in Monitor whether the recipe ran after the change and whether it succeeded. A saved recipe that has not run leaves the old dataset in place."
links:
  - title: "Trailhead: Prepare Your Data"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
All the steps so far are only a plan. The preview shows a sample, and no dataset exists yet.

1. Click the plus sign after the last node and choose **Output**.
2. Keep the type **Dataset** and give it a clear name. Click Apply.
3. Click **Save and Run** and name the recipe. **Save** alone keeps your work but starts nothing.
4. In Data Manager, open **Monitor** to see if the job is running, finished or failed.
5. Go to the list of recipes, open the menu next to yours and set a schedule.

Think about what must run before it. If the recipe reads synced objects, start it after data sync has finished. If it reads a dataset, start it after the job that builds that dataset.

Turn on notifications too, so you hear about a failure before your users do. The dataset keeps the data of the last good run, and an old number looks exactly like a new one.
