---
title: "Add a global filter to a CRM Analytics dashboard"
nav: "Global filter panel"
description: "Add a global filter panel, choose its fields, lock a value for viewers and style it to match. Also see why filtering early can make charts faster."
lang: en
section: designing-dashboards
number: 4
slug: global-filters
icon: funnel
permalink: /en/designing-dashboards/global-filters/
video: "pBkGxhKw5p4"
start: 583
end: 832
moments:
  - at: 583
    label: "What a global filter does"
  - at: 590
    label: "20 million rows or 5 million"
  - at: 645
    label: "Add the panel and its fields"
  - at: 701
    label: "Lock a filter"
  - at: 729
    label: "Remove the panel, keep the filter"
  - at: 760
    label: "Match the panel to the page"
questions:
  - q: "What is the difference between a global filter and a list widget?"
    a: "A global filter applies the same condition to many queries but cannot trigger a selection binding. A list widget has its own query, and its selection can filter other widgets or drive a binding."
  - q: "How can a global filter help performance?"
    a: "It narrows the rows each query has to read. With ten charts on one large dataset, that saving counts ten times."
  - q: "Is a locked filter a way to protect data?"
    a: "No. It only fixes what this dashboard shows. To control which rows a user may see, use row-level security on the dataset."
links:
  - title: "Trailhead: Add Selectors That Filter the Dashboard"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
A global filter applies one condition to many charts at the same time. It also saves work: if the dataset has 20 million rows and the filter leaves 5 million, each chart has less to calculate.

1. Drag the filter panel onto the page and press the plus sign.
2. Choose the dataset, then the fields, such as account name and account type.
3. In the properties, hide the title and set the filters per row to match the number you use.
4. Set the colors for the field, the value and the background.

**Locking.** You can choose a value and lock it. Viewers see the filter but cannot change it. In the video the panel is then deleted, and the filter still works, only invisible.

A hidden filter gives numbers that nobody can explain later. If you use it, write it in a text widget. And do not treat it as security: rows that people must not see belong behind a security predicate.
