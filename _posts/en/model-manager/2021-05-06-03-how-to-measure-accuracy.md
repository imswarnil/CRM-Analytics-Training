---
title: "Einstein Accuracy Analytics app: predicted vs actual"
nav: "Accuracy app"
description: "Create the accuracy app from Model Manager to compare predicted and actual results. See what must be ready first and why teams forget this step."
lang: en
section: model-manager
number: 3
slug: how-to-measure-accuracy
icon: gauge
permalink: /en/model-manager/how-to-measure-accuracy/
video: "CMAFDfxLQLc"
start: 298
end: 440
moments:
  - at: 298
    label: "When Analyze Accuracy appears"
  - at: 313
    label: "The app builds a dashboard"
  - at: 341
    label: "Find the help page"
  - at: 392
    label: "Plan for life after go-live"
questions:
  - q: "What must be in place before you can create the accuracy app?"
    a: "An active model, scored records, model fields mapped to the Salesforce object, and the permissions to create the app. You also need a terminal state, or there is nothing to compare."
  - q: "How would you decide that a model needs retraining?"
    a: "Agree on a minimum accuracy before go-live and watch the trend. One weak week can be chance, but a steady fall, or many values the model has never seen, means it is time to retrain."
links:
  - title: "Managing Einstein Discovery models in the wild"
    url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
**Analyze Accuracy** builds an analytics app from a template. Its dashboard compares the predicted field with the actual field for records that have reached their terminal state.

If you cannot see the option, check these points:

1. The prediction has an active model.
2. At least one record has been scored.
3. The model's fields are mapped to the Salesforce object.
4. You have the permissions to create the app.

The instructions are deep in Salesforce Help. Search there for "Accuracy Analytics App" instead of clicking through the menu, because the menu has changed since the video.

Project plans often leave this part out. Teams spend their time on model quality before launch, then nobody checks the scores afterwards. Put a monthly check in the plan and give it an owner. An analytics admin can do it, because the scoring data and the dashboard are already on the same platform.
