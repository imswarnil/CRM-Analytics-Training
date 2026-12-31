---
title: "Embed a dashboard on an account page"
description: "Edit the account page in Lightning App Builder, drag the CRM Analytics Dashboard component onto it and choose the dashboard to show."
lang: en
section: embed-dashboards
number: 2
slug: how-to-add-one-to-an-account-page
nav: "Add to a page"
icon: app-window
permalink: /en/embed-dashboards/how-to-add-one-to-an-account-page/
video: "keuwXKOcp1g"
start: 142
end: 261
moments:
  - at: 142
    label: "Two parts: place it and filter it"
  - at: 168
    label: "Open an account"
  - at: 200
    label: "Edit the page and add the component"
  - at: 227
    label: "Choose the right dashboard"
  - at: 240
    label: "Design a dashboard for this space"
questions:
  - q: "Which tool do you use to put a dashboard on a record page?"
    a: "Lightning App Builder. Open a record, choose Edit Page and drag the CRM Analytics Dashboard component to the page. Then save and activate the page if it is new."
  - q: "Some users see the embedded dashboard and others see an error. Why?"
    a: "The page is visible to all, but the dashboard needs a CRM Analytics license and access to its app. Hide the component from other users with a visibility rule."
---
You need no code to put a dashboard on a record page.

1. In Salesforce, go to Accounts and open any account. If the list is empty, change it from Recently Viewed to All Accounts.
2. Open the gear menu at the top right and choose **Edit Page**. Lightning App Builder opens.
3. Find the analytics dashboard component in the list on the left. In 2021 it still had the name Einstein Analytics.
4. Drag it to the place on the page where you want it.
5. It may select a dashboard you opened recently. If that is not the right one, search for yours in the panel on the right.

A large dashboard made for a full screen looks poor in half a page. Build a separate one for this place, with a few numbers and one or two charts.

At this point the dashboard shows all accounts together. The next step is the filter that limits it to the record on the screen.
