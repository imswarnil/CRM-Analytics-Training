---
title: "Choose the columns and the algorithm for your model"
nav: "Columns and algorithm"
description: "How automatic column selection works with wide datasets, how to review columns with a business expert, and when to change the model algorithm."
lang: en
section: einstein-discovery-stories
number: 12
slug: columns-and-algorithm
icon: list-checks
permalink: /en/einstein-discovery-stories/columns-and-algorithm/
video: "N1Z7GYS16Ug"
start: 717
end: 898
moments:
  - at: 717
    label: "Automatic or manual selection"
  - at: 733
    label: "More than 50 columns"
  - at: 748
    label: "Review each column with an expert"
  - at: 775
    label: "Columns that are mostly empty"
  - at: 817
    label: "A number needs regression"
  - at: 858
    label: "Let the algorithms compete"
questions:
  - q: "What does a model tournament do in Einstein Discovery?"
    a: "It trains the model with several algorithms and keeps the one that performs best. It takes longer than training with one algorithm."
  - q: "Why might you keep a linear model when a tree model scores slightly better?"
    a: "A linear model is easier to explain, because each value has a clear effect. If the gain is small, users may trust and use the simple model more."
  - q: "What do you ask a business expert about each column?"
    a: "What it means, who fills it in and when, and how often it is empty. A column that is filled in only after the result is known cannot be used."
---
The settings screen lists all columns. If the dataset has more than 50, the automatic choice in the video keeps at most 50, and the others are gray. Salesforce's current list of limits names no maximum, so look at what your screen shows. You can switch columns on or off yourself.

Do not do this alone. Book a call with someone who knows the process and go through the list. What does the column mean? Is it always filled in? A discount column that is empty in most rows teaches the model very little.

You may see an extra predicted column in the video. It is there because this dataset was already scored once. You will not have it, and it should never be an input.

The algorithm is set here too. The outcome is a number, so the tool starts with a linear model, called GLM. You can choose a tree-based one, such as GBM, XGBoost or random forest. Or start a tournament, which tries them all and takes more time.

Begin with the default. Change it only for a clear reason.
