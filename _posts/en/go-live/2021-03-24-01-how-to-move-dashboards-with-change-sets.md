---
title: "Move dashboards to production with change sets"
nav: "Change sets"
description: "Change sets are the simple way to move CRM Analytics dashboards from sandbox to production. See what the Metadata API leaves for you to fix."
lang: en
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: /en/go-live/how-to-move-dashboards-with-change-sets/
video: "-_XMAbPTbW4"
start: 13
end: 121
moments:
  - at: 13
    label: "Ways to move your work"
  - at: 38
    label: "Dataset Ids are different"
  - at: 78
    label: "Take the dataset XMD along"
  - at: 90
    label: "Conditional formatting is separate"
questions:
  - q: "A dashboard works in sandbox and shows errors after you copy its JSON to production. Why?"
    a: "The JSON can hold the Id of the sandbox dataset. Production has another Id for the same dataset, so it must be replaced."
  - q: "You deployed a dashboard and its dataflow, but the charts are empty. What is left to do?"
    a: "Run the data sync and the dataflow or recipe in production. A deployment moves definitions, not the rows of a dataset."
links:
  - title: "Salesforce Developers: packaging considerations for XMD"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
You built a dashboard in a sandbox and want it in production. There are two common ways.

**Change sets** are the safer choice for most teams. You pick the assets in Setup, upload them, and deploy them in the other org. Look at the dependencies before you upload, because a dashboard is of no use without its dataset and the job that fills it.

**The Metadata API** or copied JSON gives you more control and more to fix by hand:

- Dashboard JSON can contain dataset Ids. The Id in production is different, so find and replace it.
- The dataset's XMD, with labels, formats and colors, has to be moved too.
- The dashboard's own XMD holds the conditional formatting. If you forget it, the dashboard works but the colors are gone.

Neither way moves data. After the deployment, run the sync and the recipe or dataflow in production.

Check the security predicate of each dataset in production before you share the app.
