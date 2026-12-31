---
title: "Tell the model your outcome cannot be negative"
nav: "Set a goal above zero"
description: "When you create a model for a quantity, say that the number is zero or more. See the other choices on the setup screens and when each one matters."
lang: en
section: einstein-discovery-stories
number: 4
slug: goal-above-zero
icon: goal
permalink: /en/einstein-discovery-stories/goal-above-zero/
video: "yys0c9zPyj4"
start: 1009
end: 1134
moments:
  - at: 1009
    label: "Choose the outcome and direction"
  - at: 1023
    label: "Is the number zero or more?"
  - at: 1068
    label: "Say no to negative predictions"
  - at: 1082
    label: "Insights only or everything"
  - at: 1096
    label: "Let the tool pick the columns"
questions:
  - q: "Why would you tell a model that the outcome is never negative?"
    a: "Without it the model can predict values such as minus 20 pieces, which make no sense. The setting makes it use a form of regression that fits counts."
  - q: "When is a negative prediction correct?"
    a: "When the real value can go below zero, for example profit, margin or net change in customers. Then you must not limit the outcome to zero or more."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
The first setup screen asks what you want to improve and in which direction. Here that is daily quantity, as high as possible.

Next comes a small question with a real effect: can the value be below zero? A store cannot sell minus 40 hats, and this data has no returns. So choose the option for numbers of zero or more. The model then never suggests an impossible result.

Two more choices follow:

- **Insights only, or insights and predictions.** With millions of rows, a quick first run without predictions saves waiting time. This dataset has six columns, so run everything.
- **Automatic or manual columns.** Automatic is a good start, and you can change the selection afterwards.

Salesforce now uses the word model instead of story, so today you click **Create Model** on the dataset. Some screens look different from the video, but the goal and the column choice are still there.
