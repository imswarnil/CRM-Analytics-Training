---
title: "Set up a story: goal, dates and categories"
nav: "Story settings"
description: "Choose what to maximize, pick the right date grouping, leave out a period, and decide what happens to rare categories before you create a story."
lang: en
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: /en/statistics/how-to-set-up-a-story/
video: "HqbInfF2-18"
start: 130
end: 356
moments:
  - at: 130
    label: "The retail sales example"
  - at: 173
    label: "Create the story and set the goal"
  - at: 219
    label: "Choose how to group dates"
  - at: 274
    label: "Leave out part of the year"
  - at: 301
    label: "Rare values and the Other group"
  - at: 338
    label: "Order of the bars"
questions:
  - q: "When do you use month of year instead of month?"
    a: "When you have several years and want to test for seasons. Month of year puts every November together, while month keeps November 2017 and November 2018 apart."
  - q: "How many different values can one text column have in a story?"
    a: "The limit is 100 categories per column. Put rare values into Other, or use a higher level, to stay below it."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
The example has one year of daily sales by city, product, promotion and discount. The goal is to maximize daily quantity.

1. In Analytics Studio, open the menu of the dataset and create a story.
2. Choose the column and the direction, here maximize.
3. Give it a clear name. You will make several versions, and "Story 3" tells you nothing later.

Then look at the columns.

**Dates** are grouped by month at first. By day gives 365 values, which is over the limit of 100. By year gives a single bar here. With several years of data, try month of year or day of week to test for seasons.

You can also set a start and end date. That saves you from making a second dataset just to leave out December.

**Text columns** list their values with row counts. Clear the ones you do not want, then choose what happens to them: put them together in Other, or drop the rows. These are different choices. Dropping rows changes every average in the story.

Today the button says Create Model, but the choices are similar.
