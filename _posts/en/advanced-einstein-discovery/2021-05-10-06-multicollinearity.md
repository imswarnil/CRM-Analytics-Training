---
title: "What is multicollinearity? An example with sales data"
nav: "Multicollinearity"
description: "Each account executive works in one region, so both columns tell the same story. See how a lens shows this and why it makes model effects unreliable."
lang: en
section: advanced-einstein-discovery
number: 6
slug: multicollinearity
icon: copy
permalink: /en/advanced-einstein-discovery/multicollinearity/
video: "OIrIw3kVJ9c"
start: 719
end: 888
moments:
  - at: 724
    label: "A strong new insight"
  - at: 763
    label: "Why one executive does so well"
  - at: 811
    label: "The 100% clue"
  - at: 824
    label: "Check it with a lens"
  - at: 849
    label: "The problem has a name"
questions:
  - q: "What is multicollinearity?"
    a: "Two or more input columns carry nearly the same information. The model cannot tell which one deserves the effect, so single coefficients become unstable even if the prediction is still good."
  - q: "How do you find it before you train a model?"
    a: "Group a lens by both columns. If each value of one column appears with only one value of the other, they overlap. For numbers, check their correlation."
snippets:
  - title: "Does each executive sell in only one region?"
    lang: saql
    code: |
      q = load "Opportunities_Appended";
      q = group q by ('Account_Executive', 'Region');
      q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
      q = order q by ('Account_Executive' asc, 'Deals' desc);
      q = limit q 2000;
---
The new story has a nice chart for account executives. The people with the most deals are also above average, and one of them, McKenzie, is 12% better than the rest. Her why chart says it is mostly just her.

Then comes a clue. Germany is 18% of all rows, but 100% of McKenzie's rows. She sells only there.

To see if that is true for everyone, build a lens:

1. Open the dataset in Analytics Studio.
2. Make a bar chart grouped by account executive.
3. Add region as a second group.

Each person has one region. A region has several people. So the person already tells you the region, and both columns are fighting to explain the same wins. That is why Germany's effect changed so much.

Keep one. Region is better for a plan by market. Account executive is better for coaching, but it will age badly when people change jobs.
