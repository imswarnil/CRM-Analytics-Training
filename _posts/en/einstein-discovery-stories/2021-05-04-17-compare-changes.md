---
title: "Compare model versions: a good change and a bad one"
nav: "Compare two changes"
description: "Removing outliers cut the average error from 129 to 85. Removing city raised it to 164. See how to test one change at a time and go back."
lang: en
section: einstein-discovery-stories
number: 17
slug: compare-changes
icon: git-compare
permalink: /en/einstein-discovery-stories/compare-changes/
video: "N1Z7GYS16Ug"
start: 1848
end: 2087
moments:
  - at: 1851
    label: "The version without outliers"
  - at: 1878
    label: "R² and MAE both go down"
  - at: 1934
    label: "Not every alert is right"
  - at: 1987
    label: "Large sales need their own model"
  - at: 2031
    label: "Without city: much worse"
  - at: 2048
    label: "Go back to an older version"
questions:
  - q: "Why change only one setting between two versions of a model?"
    a: "If you change two things and the quality moves, you do not know which one did it. One change per version gives a clear answer."
  - q: "What should you write down for each version of a model?"
    a: "What you changed, why, the number of rows, and the main metrics. Without notes, a list of versions is hard to use a month later."
---
Two alerts, two tests, two different results.

**Test 1: no rows above 1,100.** Only a small part of the rows is lost. R² goes down a little, but the MAE drops from 129 to 85. The lower R² is more honest, because the extreme values no longer help it. This change is worth keeping.

**Test 2: no city column.** The tool had warned that city is a strong predictor. Without it, R² falls a lot and the MAE rises to 164. City was a real reason, not a leak. This change goes.

You can go back in the version history, or delete the bad version.

Remember what the first test means for users. The model now knows only sales up to 1,100. For larger ones you need a second model.

Expect many rounds like this. Change one thing, run, compare, decide. The alerts tell you what to test, and the metrics tell you if it helped.
