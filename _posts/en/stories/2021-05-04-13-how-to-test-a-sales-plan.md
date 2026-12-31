---
title: "Test a sales plan on the Predictions page"
nav: "Test a sales plan"
description: "Enter a city, month and product on the Predictions page, mark the discount as something you can change, and compare the suggested options."
lang: en
section: stories
number: 13
slug: how-to-test-a-sales-plan
icon: wand-sparkles
permalink: /en/stories/how-to-test-a-sales-plan/
video: "N1Z7GYS16Ug"
start: 898
end: 1042
moments:
  - at: 913
    label: "What-if inside the model"
  - at: 942
    label: "Boston, May, jerseys"
  - at: 958
    label: "Mark the discount as changeable"
  - at: 970
    label: "Three discounts to choose from"
  - at: 1010
    label: "811 against the usual averages"
  - at: 1027
    label: "The reasons for the number"
questions:
  - q: "Why does a prediction sometimes show no suggested improvement?"
    a: "The fields you marked as changeable already have their best value, or no other value raises the result enough. It can also mean that no field was marked."
  - q: "How do you use the Predictions page to show a model to the business?"
    a: "Enter two or three cases they know well and compare the result with their experience. If a reason sounds wrong to them, check the data before you deploy."
---
You do not have to deploy a model to try it. The Predictions page works like the card that users will see later, but only inside the model.

1. Pick the values you know. In the example: Boston, May, jerseys, no promotion.
2. Mark discount as a value you can change.
3. Read the prediction. It is 811 pieces.
4. Look at the suggestions. A discount of 5%, 10% or 20% would raise the number, and each option shows by how much.

Pick 10% and the prediction moves up. No more suggestions appear, because nothing better is left for that field.

Is 811 a lot? Compare it with averages you know: 335 for all rows, and about 800 for Boston. So it is a normal result for a strong city.

The page also lists the main reasons for each prediction. It is a good way to show the idea to a manager before anything appears in Salesforce. The options are estimates from past sales, not a promise.
