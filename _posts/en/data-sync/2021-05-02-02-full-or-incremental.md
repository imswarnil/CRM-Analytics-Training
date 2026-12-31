---
title: "Full or incremental data sync: which one?"
nav: "Full or incremental"
description: "Incremental sync reads only changed records and is fast, but it can miss deletes and formula changes. Run a full sync from time to time."
lang: en
section: data-sync
number: 2
slug: full-or-incremental
icon: history
permalink: /en/data-sync/full-or-incremental/
video: "Dll-NX8n5ys"
start: 121
end: 196
moments:
  - at: 121
    label: "More dataflows and connectors"
  - at: 128
    label: "The limit of 100 objects"
  - at: 154
    label: "Why you still need a full sync"
questions:
  - q: "Deleted opportunities still show on a dashboard although sync runs every hour. Why?"
    a: "The object probably uses incremental sync, which looks for changed records and can miss deletes. Run a full sync, then the recipe or dataflow."
  - q: "Why can a formula field be out of date after an incremental sync?"
    a: "When a formula result changes because of another record, the last modified date of this record stays the same. Incremental sync sees no change and skips it."
---
Sync has two main ways to run for each object.

**Full** reads every record again. It is slower and always correct.

**Incremental** reads only the records that changed since the last run. It is fast and a good choice for large Salesforce objects that sync many times a day.

The weak side of incremental sync is what it cannot see. It looks at the modified date of a record. A deleted record may stay in your copy, and a value that changed without touching that date, such as a formula, is skipped. The dashboard then shows numbers that no longer match Salesforce, and no job reports an error.

The remedy is easy: run a full sync once in a while, for example every weekend. There is also a periodic full option for Salesforce objects that combines the two.

Two more points for planning. You can sync up to 100 objects, counting Salesforce and other sources together. And sync has its own schedule, separate from your recipes and dataflows.
