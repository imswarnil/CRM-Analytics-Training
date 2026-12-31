---
title: "Why joined datasets show wrong totals"
nav: "Wrong totals after joins"
description: "Joined rows repeat amounts, so a simple sum doubles them. See the error in a lens and learn how to get the correct total again."
lang: en
section: datasets
number: 16
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: /en/datasets/why-totals-are-wrong-after-a-join/
video: "y75FIZalPHU"
start: 1628
end: 1949
moments:
  - at: 1628
    label: "The case for lookups"
  - at: 1717
    label: "Frank explores a clean dataset"
  - at: 1756
    label: "The same question, wrong number"
  - at: 1793
    label: "The two datasets side by side"
  - at: 1866
    label: "Group by opportunity, use the average"
  - at: 1905
    label: "A compare table instead"
questions:
  - q: "Dashboard revenue is higher than in Salesforce. What is a likely cause?"
    a: "Repeated rows after a join. Compare the row count with the unique count of opportunity IDs, then fix the grain in the recipe or remove the duplicates in the query."
  - q: "How do you sum an amount correctly when rows repeat?"
    a: "Reduce the data to one row per opportunity first, taking the average or maximum of the amount, then sum those values. Better still, use a dataset with one row per opportunity."
snippets:
  - title: "Count each opportunity's amount once"
    lang: saql
    code: |
      q = load "Opps_With_Cases";
      q = group q by ('AccountId', 'OppId');
      q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
      q = group q by 'AccountId';
      q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
Think of Frank, a sales user who explores data himself. On a dataset with one row per opportunity he groups by account, sums the amount and reads 1,500 for account 1. That is correct: 500 plus 1,000.

Give him the dataset that joins opportunities to cases and the same clicks show 3,000. Each opportunity is stored twice because the account has two cases. No warning appears, and Frank has no reason to doubt the number.

To repair it in a lens, he must group by account and by opportunity and take the average amount instead of the sum. Each opportunity is then right, but he still has to add them up. A compare table or SAQL can finish the job. Most users will not get that far.

This is why base datasets should use lookups. Simple questions then have simple, correct answers.

Test a new dataset the way Frank would: one sum, one group, compared with a Salesforce report. If they differ, look for repeated rows.
