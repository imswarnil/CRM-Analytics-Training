---
title: "Build in production and keep backups"
nav: "Build in production"
description: "You can build CRM Analytics dashboards in production if you use a separate app and a separate data job. Keep copies of your JSON files as well."
lang: en
section: migration-encryption-sdk
number: 2
slug: build-in-production
icon: archive
permalink: /en/migration-encryption-sdk/build-in-production/
video: "-_XMAbPTbW4"
start: 121
end: 208
moments:
  - at: 127
    label: "Is it safe to build in production?"
  - at: 141
    label: "Use a separate app"
  - at: 170
    label: "Back up the JSON files"
  - at: 199
    label: "Keep versions"
questions:
  - q: "Can you develop CRM Analytics dashboards directly in production?"
    a: "Yes, if company rules allow it. Dashboards only read data, so a private app and separate recipes keep your work away from users until it is ready."
  - q: "How do you get back an older version of a dashboard?"
    a: "CRM Analytics keeps earlier versions of dashboards, lenses, recipes and dataflows, up to 20 for each. You can restore one through version history, the REST API or the Salesforce CLI."
links:
  - title: "Salesforce Developers: back up and restore with the History API"
    url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html
---
For Apex code the answer is always "build in a sandbox". Analytics is different, because a dashboard reads data and does not change it. Many teams build in production, where the data is real and complete.

It is safe under two conditions:

- Work in a **separate app** that only the builders can open.
- Use a **separate recipe or dataflow**, so a mistake cannot break a dataset people use.

When the dashboard is ready, move it to the shared app. If your company has strict release rules, use a sandbox and deploy.

**Backups.** When this was recorded, the advice was to download the dataflow files and save dashboards under new names. Today CRM Analytics keeps up to 20 earlier versions of each dashboard, lens, recipe and dataflow. That history is deleted together with the asset, and it does not include the XMD of a dataset.

So the old habit is still useful. Download the JSON before a large change and keep it outside the org.
