---
title: "\"What is the difference\": compare two groups in a story"
nav: "Compare two groups"
description: "Compare November with December, or a test group with a control group, and see which part of the gap is left once other factors are taken out."
lang: en
section: statistics
number: 11
slug: how-to-compare-two-groups
icon: scale
permalink: /en/statistics/how-to-compare-two-groups/
video: "o2_2j4X1KQI"
start: 280
end: 389
moments:
  - at: 280
    label: "December is lower than November"
  - at: 292
    label: "Ask for the difference"
  - at: 308
    label: "Coupons and displays explain part"
  - at: 337
    label: "Use it for an A/B test"
  - at: 351
    label: "The regression behind the chart"
questions:
  - q: "Why not compare the plain averages of a test group and a control group?"
    a: "If the groups differ in other ways, such as region or product, the plain gap mixes those differences with the effect of the test. A regression separates them, but only for columns you have."
  - q: "What is the difference between \"why it happened\" and \"what is the difference\"?"
    a: "The first compares one group with the overall average. The second compares two groups that you choose with each other."
---
November is the best month and December is lower. To see why, ask for the difference between the two months.

You get another waterfall. This time it starts with one month and ends with the other. Two bars stand out: coupons and display promotions work less well in December. There is also a bar of -67 units for the month itself. So even with the same promotions, December would sell less.

This view is also useful for an A/B test. Take one group that saw the new offer and one that did not, and compare them. The bar for the group itself is the effect of the offer, after the other columns are taken into account. If one group had more customers from a strong city, that part goes into its own bar.

It can only correct for columns in the data. A good random split is still the best start.

Behind these charts is a regression model. Not the simple one from school, but a version that can handle many columns and pairs of columns.
