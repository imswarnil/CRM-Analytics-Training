---
title: "Edit a deployed model and find its prediction ID"
nav: "Edit model settings"
description: "Fix missing columns, disable a model, open the story behind it and copy the prediction ID, all in Model Manager and without deploying again."
lang: en
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: /en/model-manager/how-to-edit-a-deployed-model/
video: "CMAFDfxLQLc"
start: 130
end: 298
moments:
  - at: 142
    label: "Read the list of predictions"
  - at: 170
    label: "Fix missing columns in the field map"
  - at: 200
    label: "Disable a model or open its story"
  - at: 256
    label: "Copy the prediction ID"
  - at: 271
    label: "Score records and daily limits"
questions:
  - q: "Where do you find the ID you need to call a prediction from Apex or REST?"
    a: "Open the prediction's settings in Model Manager. The prediction definition ID is shown there, and it starts with 1OR."
  - q: "A prediction shows a missing columns warning. What do you check first?"
    a: "The field map. A model column may not be mapped, or the mapped Salesforce field may be empty or renamed. Correct the mapping in the settings instead of deploying again."
  - q: "What is a terminal state?"
    a: "The condition that says a record is finished, such as Closed equals true on an opportunity. Only finished records have a real result to compare with the prediction."
snippets:
  - title: "Ask for a prediction by REST (POST .../smartdatadiscovery/predict)"
    lang: json
    code: |
      {
        "predictionDefinition": "yourPredictionDefinitionId",
        "type": "RawData",
        "columnNames": ["Amount", "Region", "Lead_Source"],
        "rows": [["25000", "Germany", "Web"]]
      }
links:
  - title: "Trailhead: Get Predictions with REST Requests"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Click a prediction to see its models. If you have several, the number shows the order in which they are tried.

There are two sets of settings, and people often mix them up:

1. **Model settings** hold the field map, the segment filter and the actionable variables. Go here when a warning says a column is missing.
2. **Prediction settings** hold the object, the field that receives the score, and the terminal state.

The menu next to a model also lets you disable it or open the story it came from. That helps when you find a model months later and nobody remembers how it was made. Salesforce now mostly says "model" where the video says "story".

The prediction settings also show the prediction ID. Copy it when a developer wants to call the prediction through the API.

You can score records from here too. There is a limit for each 24 hours. If a big job reaches it, scoring pauses and continues the next day.
