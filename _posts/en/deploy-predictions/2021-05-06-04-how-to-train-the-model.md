---
title: "Train the model: run time, bias and too many columns"
nav: "Train without your bias"
description: "Save time with an insights-only first run, let the tool pick the columns so your opinion does not, and know what to do with too many columns."
lang: en
section: deploy-predictions
number: 4
slug: how-to-train-the-model
icon: timer
permalink: /en/deploy-predictions/how-to-train-the-model/
video: "yS1hQtdjGr4"
start: 929
end: 1146
moments:
  - at: 929
    label: "Goal: more pieces, never below zero"
  - at: 954
    label: "What the dataset tracks"
  - at: 1006
    label: "Insights only for big data"
  - at: 1057
    label: "The full run takes longer"
  - at: 1083
    label: "Leave your own opinion out"
  - at: 1095
    label: "More than 50 columns"
questions:
  - q: "Why is it risky to remove a column because you feel it does not matter?"
    a: "Your opinion is not evidence, and you may hide a real cause. Leave the column in, look at what the model finds, and then decide with the metrics."
  - q: "Your dataset has 200 columns. How do you start?"
    a: "Use automatic selection to get a first set of columns. Then review the list with someone who knows the process, and swap columns where the choice makes no sense."
---
The settings are the same as before: maximize daily quantity, with values of zero or more. Three tips save time and trouble.

**Start small when the data is big.** A full run can take from a few minutes to an hour. On the first run you will often find something to fix, and then you wait again. So choose insights only, clean up the columns, and do the full run later. The screens have changed since 2021, but short first tests are still a good idea.

**Do not choose columns by feeling.** You may believe that discount has no effect. Leave it in and let the data answer. Your own belief is also a bias.

**Watch the number of columns.** The video names a maximum of 50; Salesforce's current list of limits gives only a minimum of 3. If you select manually from 200 columns, you must reduce the list yourself before it runs. With the automatic option the tool makes a first selection, and you correct it afterwards.

Someone from the business should still read the final list.
