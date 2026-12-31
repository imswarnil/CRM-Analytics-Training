---
title: "Explore your data before you create a model"
nav: "Explore the data first"
description: "Open the dataset as a lens before you train. Check the number of rows per value, switch to averages, and write down what you see to test it later."
lang: en
section: einstein-discovery-stories
number: 3
slug: explore-first
icon: telescope
permalink: /en/einstein-discovery-stories/explore-first/
video: "yys0c9zPyj4"
start: 707
end: 1009
moments:
  - at: 719
    label: "Open the dataset as a lens"
  - at: 802
    label: "Switch to the average quantity"
  - at: 855
    label: "November and December are high"
  - at: 886
    label: "Two cities stand out"
  - at: 898
    label: "Mail-in is common and weak"
  - at: 980
    label: "What a quick look can reveal"
questions:
  - q: "Why look at the average and the row count together?"
    a: "The average shows which group does well, and the count shows how much data is behind it. A high average from a handful of rows is weak evidence."
  - q: "Your training data is perfectly even across all categories. Is that normal?"
    a: "No. Real data is uneven, so even data is often made for a demo or already sampled. Ask where it comes from before you trust results based on it."
---
Click the dataset to open it as a lens. Five minutes here can save hours later.

**First, count rows.** There are about 30,000. Group them by city, item, discount and month. Every value has a similar number of rows, which is a sign of demo data. Real data is much less tidy.

**Then change the measure to the average daily quantity.** A sum would only show who has more rows. Now you see differences:

- November and December are well above the other months.
- Boston and San Francisco beat the other cities, with the same number of rows.
- Discounts look almost equal.
- Mail-in promotions make up more than half of the rows, about 17,000, and have the lowest average.

People in the business may already know these facts. What they usually cannot say is why. Write your questions down and keep them for the model.

Also look at yes or no fields. If nearly all rows have the same answer, the model has little to learn from.
