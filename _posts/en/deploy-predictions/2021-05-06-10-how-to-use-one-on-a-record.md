---
title: "Use a prediction on a record: plan, change, save"
nav: "Use it on a record"
description: "A manager plans sunglasses for August, gets 497, changes the promotion and sees 903. Saving the record also writes the score to its field."
lang: en
section: deploy-predictions
number: 10
slug: how-to-use-one-on-a-record
icon: mouse-pointer-click
permalink: /en/deploy-predictions/how-to-use-one-on-a-record/
video: "yS1hQtdjGr4"
start: 2105
end: 2260
moments:
  - at: 2117
    label: "The stored field is still empty"
  - at: 2130
    label: "Save the record to store the score"
  - at: 2155
    label: "A better example: a future sale"
  - at: 2193
    label: "Leave the quantity empty"
  - at: 2205
    label: "497, with reasons"
  - at: 2229
    label: "Change the promotion to display"
questions:
  - q: "The card shows a score, but the prediction field on the same record is empty. Why?"
    a: "The card calculates its score when the page opens. The field is written when the record is saved or when a scoring job runs, and neither has happened yet."
  - q: "Why is a finished record a poor example for a demo of predictions?"
    a: "Its result is already known, so there is nothing left to decide. Use an open or new record, where a change can still affect the outcome."
---
On an old record the card shows 221. The real quantity is 120, so this model is not very exact. The prediction field is still empty at that moment. Open the record for editing and save it, even without a change, and 221 is written to the field.

But an old sale is not the real use. This is:

1. A manager in Boston creates a record for next August: sunglasses, a small discount, no promotion. The quantity stays empty.
2. The card predicts 497 and shows the reasons. Boston and August both help.
3. It suggests another promotion, display.
4. The manager changes the promotion and saves. The prediction is now 903, and the field holds the same number.

So the user gets a number, a reason and something to do, all on the page where the work happens.

Tell users that this is an estimate. The model learned from past sales, and the promotion may not work as well next time.
