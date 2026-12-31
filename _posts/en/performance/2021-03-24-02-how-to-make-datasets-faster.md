---
title: "Make datasets faster to query"
description: "Do the hard work when data loads, not when a dashboard opens. Create flag fields, drop decimals you do not need and test with realistic data."
lang: en
section: performance
number: 2
slug: how-to-make-datasets-faster
nav: "Faster datasets"
icon: database-zap
permalink: /en/performance/how-to-make-datasets-faster/
video: "7GnANeEAS60"
start: 168
end: 271
moments:
  - at: 168
    label: "The order of groups in SAQL"
  - at: 182
    label: "Fewer decimals"
  - at: 196
    label: "Why a sandbox sample can mislead"
  - at: 244
    label: "Create flags when the data loads"
  - at: 262
    label: "Shared fields for connected data"
questions:
  - q: "What is cardinality and why does it matter for speed?"
    a: "It is the number of different values in a field. Grouping by a field with a million values, such as a record ID, is much more work than grouping by one with ten."
  - q: "The dashboard is fast in the sandbox but slow in production. Why?"
    a: "The sandbox usually has fewer rows and less varied values. Test with a data volume and mix of values close to production."
snippets:
  - title: "A flag to filter on"
    lang: saql
    code: |
      case
        when 'Amount' >= 100000 && 'DaysOpen' > 90 then "Yes"
        else "No"
      end
links:
  - title: "Trailhead: Study Up on the Data Layer"
    url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
Work done once, when the data loads, is not repeated for each user.

**Create flags early.** If a chart checks four conditions to find deals at risk, do that check in the recipe or dataflow and save the answer as "Yes" or "No". The dashboard then filters on one field, and every chart uses the same rule.

**Drop decimals.** An age in days needs none.

**Watch the order of groups.** In heavy SAQL, group first by the field with the most different values, then sort the result the way you want it.

**Add shared fields.** Region, owner or account in every dataset lets you connect them without a binding.

The mistake to avoid is testing with an easy sample. If you copy a million rows and they all come from one state, a chart by state looks very fast. Production has all the states and many other values. Copy a sample that has the same mix as the real data.
