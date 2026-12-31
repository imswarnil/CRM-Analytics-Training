---
title: "Security predicate: users see only their records"
nav: "Only your own records"
description: "A security predicate is a filter that runs on every query. Compare the owner Id with the logged-in user and each person sees only their rows."
lang: en
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: /en/security/how-to-show-users-only-their-records/
video: "bMAmFPI1qLY"
start: 279
end: 395
moments:
  - at: 289
    label: "Where the predicate lives"
  - at: 301
    label: "Learn from the sales app"
  - at: 326
    label: "A fixed filter"
  - at: 338
    label: "Only records you own"
  - at: 367
    label: "Who sees which row"
questions:
  - q: "How does a security predicate decide which rows a user gets?"
    a: "It is a filter stored on the dataset and added to every query. A row is returned only if the condition is true for the user who asks."
  - q: "You changed the predicate in the dataflow, but nothing changed on the dataset. Why?"
    a: "The predicate in the job is used only when the dataset is first created. After that you have to edit it on the dataset itself."
snippets:
  - title: "Only the owner sees the row"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "A fixed filter: everyone sees one country"
    lang: text
    code: |
      'BillingCountry' == "Hungary"
links:
  - title: "Salesforce: Analytics security guide (PDF)"
    url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
A security predicate is a filter on the dataset that nobody can switch off. Every lens and dashboard that reads the dataset gets it.

To see or change one, edit the dataset and look for the security predicate field. If you have the Sales Analytics app, open one of its datasets. They come with working examples you can learn from.

There are two simple kinds:

- **A fixed filter.** Everyone sees only certain rows, for example one country. It is rare.
- **Record ownership.** The `OwnerId` of the row is compared with the Id of the person who is logged in. If you own two opportunities you see two, and if you own none you see none.

The value `$User.Id` is filled in for each user when the query runs, so one line works for everybody.

One trap: when the dataset exists, a new predicate in the recipe or dataflow has no effect. Change it on the dataset, and in the job too.
