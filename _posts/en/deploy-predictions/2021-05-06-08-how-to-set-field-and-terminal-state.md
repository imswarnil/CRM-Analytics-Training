---
title: "Prediction field, terminal state and actionable variables"
nav: "Field and end state"
description: "The last steps of the wizard: store the score in a field, say when a record is finished, set segments, and choose the fields a user can change."
lang: en
section: deploy-predictions
number: 8
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: /en/deploy-predictions/how-to-set-field-and-terminal-state/
video: "yS1hQtdjGr4"
start: 1702
end: 1906
moments:
  - at: 1708
    label: "Create a field for the score"
  - at: 1746
    label: "Say when a record is finished"
  - at: 1771
    label: "Here: the quantity is filled in"
  - at: 1795
    label: "For deals: closed"
  - at: 1819
    label: "A segment for each model"
  - at: 1857
    label: "Fields that users can change"
questions:
  - q: "Why store a prediction in a field if the page already shows it?"
    a: "Reports, list views and automation need a stored value. You also need it to compare the prediction with the real result later."
  - q: "What terminal state would you set for a case resolution time prediction?"
    a: "The case is closed. From then on the real time is known, so there is nothing to predict and the two values can be compared."
---
Four choices remain in the wizard.

**The prediction field.** It is a custom field on the object that holds the score. Give it a name that users understand, such as Predicted Quantity.

**The terminal state.** This rule says when a record is finished. For Daily Sales: the quantity is zero or more, so somebody has filled it in. For an opportunity: it is closed. From that point no new prediction is needed, and the stored score can be compared with what happened.

**Segments.** With one model you skip this. With two, each gets a filter, so that every record goes to the right one.

**Actionable variables.** Choose the fields a user can influence. A manager can change the discount and the promotion, but cannot move the store to another city. If you choose city, the card gives silly advice.

Review the settings and click **Deploy**. The labels in today's wizard differ a little from the video, so read each step before you click Next.
