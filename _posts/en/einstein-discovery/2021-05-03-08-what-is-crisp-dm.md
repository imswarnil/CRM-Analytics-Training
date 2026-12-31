---
title: "CRISP-DM: the six steps of a prediction project"
nav: "The CRISP-DM method"
description: "CRISP-DM splits a prediction project into six steps, from business understanding to deployment. See what to do in Einstein Discovery at each one."
lang: en
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: /en/einstein-discovery/what-is-crisp-dm/
video: "8j8znCSR_SU"
start: 127
end: 397
moments:
  - at: 139
    label: "Start with the business"
  - at: 196
    label: "The CRISP-DM method"
  - at: 247
    label: "Understand and prepare data"
  - at: 277
    label: "Build several models"
  - at: 302
    label: "Evaluate before you deploy"
  - at: 338
    label: "Test quietly with a few users"
questions:
  - q: "What are the six steps of CRISP-DM?"
    a: "Business understanding, data understanding, data preparation, modeling, evaluation and deployment. You often go back to an earlier step."
  - q: "What is a dark launch of a prediction?"
    a: "The model runs on real records, but only a few people see the scores, or nobody does. After some weeks you compare predicted and actual results before you give it to everyone."
links:
  - title: "Trailhead: Evaluate a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
CRISP-DM is an old and well-known way to run data projects.

1. **Business understanding.** Reduce all the wishes to one outcome.
2. **Data understanding.** See which fields you have and which are missing.
3. **Data preparation.** Join sources and create fields, usually in a recipe.
4. **Modeling.** Run several versions and compare them.
5. **Evaluation.** Check the quality, if possible with a data scientist.
6. **Deployment.** Give the predictions to users.

Notice how little of this is about the model: only steps 4 and 5. The rest depends on how well you know the business and its data.

Between evaluation and deployment, consider a quiet test. Let a few experienced users see the scores, or score records in the background, and compare with what really happens after some weeks.

Deployment is not the end. Behaviour changes, and a model gets old. Watch its accuracy in Model Manager. Many teams plan the build and forget this part, and then nobody notices when the scores stop being right.
