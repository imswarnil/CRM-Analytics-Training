---
title: "Get a prediction by API: score, reasons, improvements"
nav: "Predict by API"
description: "Another system sends field values to Salesforce and gets a prediction back. See the request, and the settings you need for reasons and improvements."
lang: en
section: deploy-predictions
number: 17
slug: how-to-get-one-by-api
icon: braces
permalink: /en/deploy-predictions/how-to-get-one-by-api/
video: "rrJG90wzjqw"
start: 990
end: 1097
moments:
  - at: 990
    label: "The third way to use a prediction"
  - at: 1010
    label: "Send fields, get an answer"
  - at: 1023
    label: "What the dataflow does not return"
  - at: 1039
    label: "Where to find the documentation"
  - at: 1068
    label: "The three ways together"
questions:
  - q: "Your API call returns a score but no reasons. Why?"
    a: "Since API version 50.0, only the prediction is returned by default. Ask for more in the settings: maxMiddleValues for the top reasons and maxPrescriptions for improvements."
  - q: "How many Salesforce records can you score in one API request?"
    a: "Up to 200 record IDs. For more, split them into several requests or use a bulk scoring job."
snippets:
  - title: "Request to POST /smartdatadiscovery/predict"
    lang: json
    code: |
      {
        "predictionDefinition": "YOUR_PREDICTION_ID",
        "type": "RawData",
        "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
        "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
        "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
      }
links:
  - title: "Trailhead: Get Predictions with REST Requests"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
A web shop or a planning tool can use the same prediction. It sends a request to Salesforce with three things: the ID of the prediction, the names of the columns, and one or more rows of values. The answer has one prediction for each row, in the same order.

You can also send the IDs of Salesforce records, if the prediction belongs to that object. Then Salesforce reads the values itself.

The API can return the score, the main reasons and the suggested improvements. You have to ask for the last two in the settings. The dataflow in this video gives only the score.

You need a license that includes Einstein Discovery, and a developer to build the call.

Now you know all three ways:

- **Record page**, for a decision about one record
- **Dataset**, for lists, dashboards and quiet tests
- **API**, for everything outside Salesforce

They can all use the same model, so you train it once and choose the place that fits the user.
