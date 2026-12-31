---
title: "Alerts and widget comments"
description: "Set a notification that emails you when a number passes a limit, and annotate a widget to discuss it with colleagues in Chatter."
lang: en
section: share-dashboards
number: 2
slug: how-to-set-alerts-and-comments
nav: "Alerts and comments"
icon: bell
permalink: /en/share-dashboards/how-to-set-alerts-and-comments/
video: "O3VOuWrCsIY"
start: 114
end: 330
moments:
  - at: 114
    label: "One dashboard, many users"
  - at: 133
    label: "Set a notification on a widget"
  - at: 187
    label: "The limit and the filter it keeps"
  - at: 246
    label: "Set alerts for managers, and on mobile"
  - at: 263
    label: "Annotate a widget in Chatter"
questions:
  - q: "How many notifications can one CRM Analytics user have?"
    a: "Ten at a time. Each one runs a query on its schedule, so ask people to keep only the ones they act on."
  - q: "Two users set an alert on the same number but get different results. Why?"
    a: "A notification keeps the filters that were on when it was created. One may watch the whole company and the other only one state, and row-level security can also differ."
  - q: "Can you set a notification on any dashboard widget?"
    a: "On most of them, but not on timelines or values tables. Use a number or chart that shows the measure instead."
links:
  - title: "Trailhead: Personalize Your Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_exploration_dashboard_navigation/wave_personalize_your_analytics
---
A notification checks a number for you, so nobody has to open the dashboard every day.

1. In view mode, open the menu on a number or chart and choose **Set Notification**.
2. Enter the condition, for example sum of amount greater than 76 million.
3. Choose how often it is checked, and whether you want an email only the first time.
4. Save. For a test, use a very low limit so the email arrives.

The alert remembers the filters that are on. Filter to Oregon first and you watch Oregon, not the whole company. That is why each user sets their own. Each person can have ten.

In 2021 you had to log in as a manager to create an alert for them. Now you can add recipients who have access to the dashboard.

**Annotate**, in the same menu, is for discussion. Write a comment, mention a person or group, and attach a screenshot. It also appears in Chatter. It also works for feedback while a dashboard is being built.
