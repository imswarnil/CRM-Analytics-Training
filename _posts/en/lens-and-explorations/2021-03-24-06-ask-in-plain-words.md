---
title: "Ask questions in plain words in CRM Analytics"
nav: "Ask in plain words"
description: "Type a question such as \"amount by industry\" and get a chart. Learn which setting to turn on and how to word a question so it works."
lang: en
section: lens-and-explorations
number: 6
slug: ask-in-plain-words
icon: message-circle-question-mark
permalink: /en/lens-and-explorations/ask-in-plain-words/
video: "G3NLtd5A1VM"
start: 888
end: 996
moments:
  - at: 888
    label: "Why typed questions matter"
  - at: 919
    label: "The setting behind it"
  - at: 945
    label: "Put the measure first"
  - at: 970
    label: "Colors carry over"
questions:
  - q: "The box for typed questions is missing in a lens. What do you check?"
    a: "Check that Enable Conversational Exploration is turned on under Analytics settings in Setup."
  - q: "How do you prepare a dataset so that typed questions work well?"
    a: "Give fields the names people use in conversation, such as Account Name or Industry, and hide fields nobody needs. The suggestions are then easier to understand."
links:
  - title: "Trailhead: Create a dashboard with a conversational query"
    url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
You can type a question and let the lens build the chart. Salesforce calls this conversational exploration. It helps people who do not know which button groups the data.

An admin turns it on once, in Setup under the Analytics settings.

Then open a dataset and type. Start with the measure, then say how to split it:

- `amount by industry`
- the same question with account type added as a second group

As you type, suggestions appear. Choose the one that names the right field, because "industry" could exist on more than one object. The chart changes at once, and you can go on with the normal lens tools from there.

The labels and colors you set in the Fields panel are used here as well. That is a good reason to do that work first: people type "rep name", not `OwnerId.Name`.

If the answer looks odd, read what the chart says it measures. The usual cause is a similar field picked from the suggestions, not a wrong calculation.
