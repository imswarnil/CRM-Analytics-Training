---
title: "Add the Analytics tab and create your first app"
nav: "Analytics tab and app"
description: "Put the Analytics tab in a Salesforce app so users find it, then create a blank app to hold your work and control who can open it."
lang: en
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: /en/explore-data/how-to-create-your-first-app/
video: "G3NLtd5A1VM"
start: 17
end: 174
moments:
  - at: 17
    label: "The tab is missing in Sales"
  - at: 55
    label: "Add it to the navigation bar"
  - at: 85
    label: "Create a blank app"
  - at: 131
    label: "Share the app"
questions:
  - q: "Users say they cannot find CRM Analytics in Salesforce. What do you check?"
    a: "Check their license and permission set first. Then add the Analytics tab to the Lightning app they use, or show them Analytics Studio in the App Launcher."
  - q: "What happens when you share an app with a role?"
    a: "People in that role can open the dashboards, lenses and datasets in the app with the access level you gave. Row-level security on a dataset still limits which rows they see."
links:
  - title: "Trailhead: Create CRM Analytics Apps"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
Most users will not search the App Launcher for analytics. Put it where they already work:

1. Open the Salesforce app they use, such as Sales.
2. Select the pencil at the end of the navigation bar.
3. Add **Analytics**, drag it higher in the list and save.

This changes your own navigation bar. To give the tab to everybody, an admin adds it to the app in App Manager.

Next, make a place for your work. In Analytics Studio, choose **Create**, then **App**, then a blank app, and name it. It starts empty. Later it will hold datasets, lenses and dashboards.

An app is more than a folder. Its **Share** button decides who gets in: single users, groups or roles from Salesforce. Someone without access does not get an error. The app simply is not in their list, which is why "I cannot see the dashboard" so often means "the app was not shared with me".

Plan apps around the people who use them, not around the datasets.
