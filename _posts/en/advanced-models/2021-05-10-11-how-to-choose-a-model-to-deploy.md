---
title: "How to choose which Einstein Discovery model to deploy"
nav: "Choose which to deploy"
description: "Compare models with AUC, Gini, R², MAE and RMSE, then check where the columns come from. The simpler model is often the better one to deploy."
lang: en
section: advanced-models
number: 11
slug: how-to-choose-a-model-to-deploy
icon: trophy
permalink: /en/advanced-models/how-to-choose-a-model-to-deploy/
video: "1vYfxiqKStU"
start: 301
end: 456
moments:
  - at: 301
    label: "AUC in the cross validation tab"
  - at: 328
    label: "Compare two stories by Gini"
  - at: 356
    label: "Metrics for number predictions"
  - at: 394
    label: "Are the columns in Salesforce?"
  - at: 433
    label: "Start with a good model"
questions:
  - q: "What is the difference between MAE and RMSE?"
    a: "Both measure the typical error in the unit of the result, and lower is better. RMSE squares the errors first, so a few big misses raise it much more than they raise MAE."
  - q: "Two models have almost the same quality. How do you choose?"
    a: "Take the one with fewer columns that are easy to get in production. It is easier to explain and maintain, and there is less that can break."
  - q: "What AUC value means that a model is only guessing?"
    a: "0.5. A value of 1.0 looks perfect but usually means that a column contains the answer."
links:
  - title: "Einstein Discovery: how good is my model really?"
    url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
  - title: "The Predict node in recipes"
    url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Now compare the two stories. For a yes or no result, use one measure for both, such as Gini or AUC.

Before the extra columns the Gini was 0.451. After adding them and cleaning up, it was 0.450. All that work changed nothing, so deploy the first one.

For a number result, look at three values:

- **R²**: higher is better
- **MAE**, the average size of the error: lower is better
- **RMSE**, which punishes big errors more: lower is better

Then ask a practical question: where do the columns come from? To score Salesforce records, the model needs those values on the records. If a column comes from another system, somebody must build and maintain a way to bring it in. That can take months. Another route is the Predict node in a recipe, which scores dataset rows, so outside data can be used there.

Do not wait for the perfect model. Put a good one to work now, and replace it when better data is ready.
