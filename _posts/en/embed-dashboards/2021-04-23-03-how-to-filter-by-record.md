---
title: "Filter an embedded dashboard by record"
description: "Use Add Dashboard Filter to pass the current account to each dataset, so an embedded dashboard shows only that account. Repeat it for every dataset."
lang: en
section: embed-dashboards
number: 3
slug: how-to-filter-by-record
nav: "Filter by record"
icon: funnel
permalink: /en/embed-dashboards/how-to-filter-by-record/
video: "keuwXKOcp1g"
start: 261
end: 436
moments:
  - at: 261
    label: "Show only this account"
  - at: 276
    label: "Add a dashboard filter"
  - at: 325
    label: "Repeat for each dataset"
  - at: 352
    label: "Choose the operator"
  - at: 370
    label: "When to use a filter string"
  - at: 409
    label: "Height, title and other settings"
questions:
  - q: "An embedded dashboard has three charts, but one still shows all accounts. Why?"
    a: "That chart uses another dataset with no filter. Add a dashboard filter for every dataset on the dashboard."
  - q: "Should you filter an embedded dashboard by account name or account ID?"
    a: "By ID. Two accounts can share a name, and a name can change after the last data load. The ID is unique and never changes."
  - q: "Does the embed filter protect data?"
    a: "No. It only chooses what to show on that page. Use app sharing and row-level security to control what a user may see."
links:
  - title: "Trailhead: Filter an Embedded Dashboard"
    url: https://trailhead.salesforce.com/content/learn/projects/embed-an-einstein-analytics-dashboard-in-lightning-experience/filter-an-embedded-dashboard
---
An embedded dashboard has to know which record is open. The filter builder passes that value.

1. In Lightning App Builder, select the dashboard on the page.
2. Keep the filter builder selected and press **Add Dashboard Filter**.
3. Choose the first dataset, the field in it, and the matching field on the account.
4. Keep the operator Equals and press OK.
5. Repeat for each of the other datasets.
6. Save and open an account to test.

The step people miss is number five. This dashboard has three datasets, so it needs three filters. Without them, some charts show one customer and others show the whole company, and nothing warns you.

The video filters by account name because it is easy to follow. Account ID is safer, because names can repeat.

The other choice is a **filter string**, which you type by hand. It is useful on a Visualforce page or with a direct query. The remaining settings control the height, the title and whether users can explore.
