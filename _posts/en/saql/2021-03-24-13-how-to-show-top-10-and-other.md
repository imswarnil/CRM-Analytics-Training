---
title: "Top 10 plus Other in SAQL with offset and union"
description: "Show the ten largest accounts and put everyone else in one bar called Other. Use limit for the first part, offset for the rest and union to join them."
lang: en
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: "Top 10 plus Other"
icon: trophy
permalink: /en/saql/how-to-show-top-10-and-other/
video: "i0cy9wol9Oo"
start: 665
end: 948
moments:
  - at: 665
    label: "The question: top ten and the rest"
  - at: 743
    label: "First part: limit 10"
  - at: 768
    label: "Load the dataset only once"
  - at: 809
    label: "Second part: offset 10"
  - at: 862
    label: "Put the rest into Other"
  - at: 911
    label: "Join both and draw the chart"
questions:
  - q: "In what order do order, offset and limit come?"
    a: "Order first, then offset, then limit. Offset without a sort order makes no sense, because the skipped rows could be any rows."
  - q: "Why is a Top 10 chart without \"Other\" sometimes misleading?"
    a: "Users cannot see how much is missing. Ten accounts may be most of the business or only a small part of it."
  - q: "What does group by all do?"
    a: "It puts all rows into one group, so the aggregates return a single row for the total."
snippets:
  - title: "The ten largest accounts and Other"
    lang: saql
    code: |
      data = load "opportunities";
      top10 = group data by 'Account.Name';
      top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
      top10 = order top10 by 'sum_Amount' desc;
      top10 = limit top10 10;
      rest = group data by 'Account.Name';
      rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
      rest = order rest by 'sum_Amount' desc;
      rest = offset rest 10;
      rest = group rest by all;
      rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
      final = union top10, rest;
links:
  - title: "SAQL guide: offset"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
A top ten chart hides the rest of the business. One more bar, "Other", shows how big that rest is.

1. Load the dataset once and give that stream its own name.
2. **First part.** Group by account, sum the amount, sort from high to low and take ten rows with `limit`.
3. **Second part.** Do the same grouping and sorting, but skip the first ten rows with `offset`.
4. Put what is left into a single group and call it "Other".
5. Join the two parts with `union`.

Both parts must use the same sort order. If they do not, an account can appear in the top ten and in "Other", or in neither.

The field names must be the same as well, or `union` cannot line them up.

You can test the offset easily: set it to 9 and the tenth account should show up as the first of the rest. Set it back to 10 and it is gone.
