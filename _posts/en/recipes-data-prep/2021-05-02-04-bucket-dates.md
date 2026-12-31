---
title: "Group dates into Last Year and Last 30 Days"
nav: "Bucket dates"
description: "Use relative date buckets in a recipe to label rows Last Year or Last 30 Days, so a dashboard needs one simple toggle. Avoid ranges that overlap."
lang: en
section: recipes-data-prep
number: 4
slug: bucket-dates
icon: calendar-range
permalink: /en/recipes-data-prep/bucket-dates/
video: "RwAjt3m4uBU"
start: 623
end: 930
moments:
  - at: 623
    label: "A toggle for date ranges"
  - at: 686
    label: "Absolute or relative ranges"
  - at: 699
    label: "Label last year"
  - at: 749
    label: "Ranges must not overlap"
  - at: 799
    label: "60 to 30 days ago, last 30 days"
  - at: 876
    label: "Other dates and nulls"
questions:
  - q: "What is the difference between an absolute and a relative date bucket?"
    a: "An absolute bucket has fixed start and end dates. A relative bucket is counted from the day the recipe runs, so it moves forward by itself."
  - q: "A field built with relative date buckets was right last week and is wrong today. Why?"
    a: "The labels are written when the recipe runs. If the recipe has stopped running, \"Last 30 days\" still means the 30 days before the last run."
links:
  - title: "Salesforce Blogger: Demystifying Dates in Recipes"
    url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Users like a toggle for date ranges. Label each row in the recipe, and the toggle only has to list the values of one field.

Select the close date, click **Bucket** and choose **Relative**. Set a start and an end for each range:

| Label | Unit | From | To |
| --- | --- | --- | --- |
| Last year | Year | -1 | -1 |
| 60 to 30 days ago | Day | -60 | -30 |
| Last 30 days | Day | -29 | today |

You may mix years, quarters and days in one field. The ranges must not overlap, because a row can hold one label only. "Current year" and "Current quarter" do not fit in the same field. Make two fields for that. In early January, "Last 30 days" also reaches into last year, so test that too.

Give the remaining dates and the nulls a label as well. Schedule the recipe daily, or the labels grow old.
