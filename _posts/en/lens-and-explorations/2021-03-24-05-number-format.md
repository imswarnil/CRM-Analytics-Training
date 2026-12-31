---
title: "Format currency and find API names in a lens"
nav: "Currency and API names"
description: "Give a measure a currency symbol through a custom format, apply it to the whole dataset, and see why SAQL still needs the original API names."
lang: en
section: lens-and-explorations
number: 5
slug: number-format
icon: euro
permalink: /en/lens-and-explorations/number-format/
video: "G3NLtd5A1VM"
start: 733
end: 888
moments:
  - at: 733
    label: "Open the number format"
  - at: 755
    label: "Type your own symbol"
  - at: 804
    label: "Save for everyone"
  - at: 833
    label: "Check the result"
  - at: 861
    label: "SAQL keeps the API names"
questions:
  - q: "You renamed a field, but your SAQL query with the new name fails. Why?"
    a: "The label changed, not the API name. SAQL uses the API name, for example 'AccountId.Name', whatever the label says."
  - q: "Does a euro format convert the amounts to euros?"
    a: "No. It only changes how the number is displayed. To convert, calculate the value in the recipe or use converted currency fields from Salesforce."
snippets:
  - title: "Use API names, not labels"
    lang: saql
    code: |
      q = load "Opportunities";
      q = group q by 'AccountId.Name';
      q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
An amount without a currency symbol leaves people guessing. Fix it once for the dataset:

1. Open **Fields** in the lens and select the measure, here Amount.
2. Choose a number format. Several currency styles are ready to use.
3. If yours is missing, start a custom format and paste the symbol you need, such as €.
4. Save, and confirm that the change applies everywhere.

Refresh the page and look at the sum of amount. If you had not saved the lens, open the dataset again; the format is still there because it belongs to the dataset.

A format is only a display setting. It puts a euro sign in front of the number but does not convert anything. If the data is in dollars, the chart is now wrong.

New labels do not change field names. In SAQL the account name is still `AccountId.Name`, even when every chart says "Account Name". When a query cannot find a field, check that you used the API name.
