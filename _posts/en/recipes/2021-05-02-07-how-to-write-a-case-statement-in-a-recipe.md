---
title: 'Case statement in a recipe: date difference with blank dates'
nav: Case statement formula
description: Write datediff as a custom formula, add a case statement so records without a close date count up to today, and set the output type and default.
lang: en
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/en/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: Write datediff as a formula
- at: 1274
  label: A case for a blank close date
- at: 1341
  label: The else branch
- at: 1371
  label: Output type and default value
questions:
- q: In which order do you give the dates to datediff in a recipe?
  a: The end date first, then the start date. If you swap them, you get negative numbers.
- q: Why is checking for an empty close date not enough to find open opportunities?
  a: Salesforce requires a close date on every opportunity, so open deals hold an expected date. Use IsClosed to know if the deal is finished.
snippets:
- title: Age in days, open deals count up to now
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
---
A custom formula lets you add conditions that the Date Difference option does not have.

`datediff` takes the end date first and the start date second. `now()` is today. A `case` statement chooses which end date to use:

1. Open **Custom Formula** in a transformation.
2. Write `case when` the close date is null, then the days from the created date to `now()`.
3. In `else`, take the days from the created date to the close date.
4. Set the output type to number. You need no decimals.
5. Name the field and click Apply.

**Default value.** Leave it empty if missing values should stay visible. A zero looks like a deal that closed on day one.

**What goes wrong.** On standard opportunities the close date is never empty, because it holds the expected date. Test the closed flag instead, as in the snippet.
