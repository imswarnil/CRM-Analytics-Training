---
title: "Einstein Discovery limits, and what to do after deployment"
nav: "Limits and next steps"
description: "Know the row and column limits before you plan, find the current numbers in Salesforce Help, and monitor each model after you deploy it."
lang: en
section: einstein-discovery-intro
number: 20
slug: limits-and-next-steps
icon: ruler
permalink: /en/einstein-discovery-intro/limits-and-next-steps/
video: "ihmdSFf7-6Y"
start: 1249
end: 1380
moments:
  - at: 1251
    label: "Deploy and version history"
  - at: 1265
    label: "Practise with data you know"
  - at: 1278
    label: "Limits in a free org"
  - at: 1296
    label: "Where to find the limits"
  - at: 1327
    label: "Limits on predictions"
  - at: 1352
    label: "Monitor what you deploy"
questions:
  - q: "How many rows and columns does an Einstein Discovery model need?"
    a: "At least 400 rows with a known outcome and 3 columns: the outcome and two inputs. The maximum is 20 million rows."
  - q: "Which limits matter when thousands of users will see a prediction?"
    a: "The number of predictions your org can run in a period. Count the records that are scored, how often they change, and any bulk scoring, then compare with your license."
links:
  - title: "Salesforce Help: Einstein Discovery Capacities and Requirements"
    url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
  - title: "Trailhead: Deploy a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
When you like the model, you can deploy it from the same screen. The version history keeps older runs, so you can go back.

Before you plan a real project, look up the limits. Search Salesforce Help for "Einstein Discovery Capacities and Requirements". The main ones for building a model:

- at least 400 rows where the result is known
- at most 20 million rows
- at least 3 columns: the outcome and two others

Free practice orgs allow less than a paid org. The figures in the video are from memory and from 2021, so check the current page.

There are also limits on how many predictions you can run. Multiply the number of records by how often they change before you promise scores to the whole company.

After deployment, open Model Manager from time to time. Look for alerts and falling accuracy.

To practise, load a file about something you know well, from work or a hobby. You will notice strange insights much faster than with somebody else's data.
