---
title: "Calculate opportunity age in a recipe"
nav: "Opportunity age"
description: "Count the days between two dates with the Date Difference button or datediff, and use a case statement so open deals are measured up to today."
lang: en
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: /en/recipes/how-to-calculate-opportunity-age/
video: "RwAjt3m4uBU"
start: 1120
end: 1428
moments:
  - at: 1120
    label: "How long was the deal open"
  - at: 1146
    label: "Use Date Difference without code"
  - at: 1197
    label: "Fix a negative result"
  - at: 1246
    label: "Write the same as a formula"
  - at: 1287
    label: "A case for deals still open"
  - at: 1364
    label: "Output type and default value"
questions:
  - q: "In which order do you give the dates to datediff in a recipe?"
    a: "The end date first, then the start date. If you swap them, you get negative numbers."
  - q: "Why is checking for an empty close date not enough to find open opportunities?"
    a: "Salesforce requires a close date on every opportunity, so open deals hold an expected date. Use IsClosed to know if the deal is finished."
snippets:
  - title: "Age in days, open deals count up to now"
    lang: text
    code: |
      case
        when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
        else datediff(now(), CreatedDate)
      end
links:
  - title: "Salesforce Blogger: Demystifying Dates in Recipes"
    url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Age is the number of days from the created date to the close date.

**Without code.** Select the created date, open the formula menu and choose **Date Difference**. Pick the close date as the end. If the result is negative, you started from the wrong date.

**With a formula.** `datediff` takes the end date first and the start date second. You need this version when the rule has conditions.

An open deal needs one: count up to today, and use the close date only for finished deals. A `case` statement does that. The video tests if the close date is empty. On standard opportunities it never is, because Salesforce fills it with the expected date. Test the closed flag, as in the snippet.

Set the output to a number without decimals. Leave the default value empty if you want missing dates to stay visible. A zero looks like a deal that closed on day one.

Do this in the recipe, and every dashboard shows the same age.
