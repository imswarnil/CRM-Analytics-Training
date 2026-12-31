---
title: "Enable a prediction and use it in a list view"
description: "Switch the prediction on, wait for the scores, then add the field to a list view and sort it, so your team contacts the riskiest customers first."
lang: en
section: prediction-builder
number: 6
slug: how-to-use-a-prediction-in-a-list-view
nav: "Enable and use the scores"
icon: list-ordered
permalink: /en/prediction-builder/how-to-use-a-prediction-in-a-list-view/
video: "xnCiaQRCIX8"
start: 653
end: 758
moments:
  - at: 658
    label: "Enable the prediction"
  - at: 675
    label: "Wait for the first scores"
  - at: 697
    label: "Add the score to a list view"
  - at: 711
    label: "Sort and decide who to call first"
questions:
  - q: "Where can you use the prediction field after you enable it?"
    a: "Almost anywhere a custom field works: list views, reports, page layouts and flows. For example, a flow can create a task when the score is above 80."
  - q: "How do you check that a prediction works in real life?"
    a: "Wait until scored records are finished, then compare. In a report, group them by score range and see if the high scores really had more yes outcomes."
  - q: "You enabled a prediction but the field is empty. What do you check?"
    a: "Give it time first, as scoring can take up to an hour. Then check that the record is in the segment and is not one of the examples, and that you have access to the field."
---
When the scorecard looks right, go back to Prediction Builder and enable the prediction. Einstein now starts to fill the field on your open records. The first round can take up to an hour, so an empty field right after you enable it is normal.

Then put the score where people already work:

1. Create a list view of pending invoices.
2. Add the prediction field as a column.
3. Sort it from high to low.

The customers most likely to pay late are now at the top, and the accounts team knows whom to contact first.

A few things to agree on with the team:

- Which score is high enough to act on.
- What the action is, such as a friendly reminder or a call.
- Who looks at the list, and how often.

Tell them that the number is a probability. A customer with a high score may still pay on time. After a few weeks, compare the scores with what really happened.
