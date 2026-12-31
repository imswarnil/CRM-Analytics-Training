---
title: "Add a number formula and hide columns"
nav: "Number formula"
description: "Subtract one amount from another with a custom formula, set precision and scale, and use the Columns tab to hide fields the dataset does not need."
lang: en
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: /en/recipes/how-to-add-a-number-formula/
video: "RwAjt3m4uBU"
start: 930
end: 1117
moments:
  - at: 930
    label: "The two amounts to compare"
  - at: 953
    label: "Write the custom formula"
  - at: 989
    label: "Choose precision"
  - at: 1030
    label: "Scale and default value"
  - at: 1068
    label: "Hide and show fields in Columns"
questions:
  - q: "Amount minus InvoiceAmount is empty on some rows. What is the reason?"
    a: "One of the two fields is null, for example because the lookup found no match. A calculation with null returns null, so replace nulls first if zero is the right value."
  - q: "How do you find where a field in a recipe comes from?"
    a: "Open the Columns tab of the node. It lists every field with its source, which helps when two inputs have similar names."
links:
  - title: "Salesforce Blogger: CRM Analytics Data Platform Best Practices"
    url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
The lookup put two amounts in each row: the one from Salesforce and the one from the invoice file. Now you want the difference.

1. Select the amount column and open **Custom Formula**.
2. Start typing a field name and pick it from the suggestions. Subtract the external amount.
3. Set the output type to number.
4. Set **precision**, the total number of digits, and **scale**, the digits after the decimal point.
5. Name the field and click Apply.

Choose a realistic precision. On hundreds of millions of rows, more digits than you need cost space. Too few is worse, because a large number no longer fits. Think of the largest value you could ever get, then add a little room.

The **Columns** tab lists all fields and where they came from. Hide the ones no dashboard will use. They leave the final dataset, but you can show them again at any time.
