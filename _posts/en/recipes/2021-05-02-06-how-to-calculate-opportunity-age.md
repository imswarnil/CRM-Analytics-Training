---
title: Calculate opportunity age in a recipe
nav: Opportunity age
description: Count the days between two dates with the Date Difference option in a recipe, no code needed, and fix an age that comes out negative.
lang: en
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/en/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: How long was the deal open
- at: 1146
  label: Use Date Difference without code
- at: 1197
  label: Fix a negative result
questions:
- q: Date Difference gives a negative number of days. What is wrong?
  a: The two dates are the wrong way round. For opportunity age, start with the created date and use the close date as the end date.
- q: How can you calculate the days between two dates without writing a formula?
  a: Add a transformation on a date field and choose Date Difference. You pick the two dates, so you do not need to know the syntax.
links:
- title: 'Salesforce Blogger: Demystifying Dates in Recipes'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Age is the number of days from the created date to the close date. It tells you how long a deal was open.

1. In the recipe, select the created date and open the formula menu.
2. Choose **Date Difference**.
3. Pick the close date as the end date.
4. Name the field, for example "Opportunity Age", and click Apply.
5. Check the new column in the preview.

**What goes wrong.** If the numbers are negative, you started from the wrong date. Delete the transformation, or edit it, and begin with the created date.

You do not need to know the formula syntax for this. Use a custom formula only when the rule has conditions, such as counting up to today for a deal that is still open.

Do this in the recipe, and every dashboard shows the same age.
