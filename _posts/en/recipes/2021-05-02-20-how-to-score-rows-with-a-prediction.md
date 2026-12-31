---
title: "Score rows with Discovery Predict in a recipe"
nav: "Discovery Predict"
description: "Add an Einstein Discovery prediction to every row of a dataset. Pick the deployed prediction, map its fields and choose how many reasons to include."
lang: en
section: recipes
number: 20
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: /en/recipes/how-to-score-rows-with-a-prediction/
video: "2wrjldh2BIE"
start: 15
end: 118
moments:
  - at: 15
    label: "A recipe with a prediction"
  - at: 41
    label: "Map the fields"
  - at: 65
    label: "Top predictors and improvements"
  - at: 97
    label: "The steps in short"
questions:
  - q: "What do you need before you can use Discovery Predict in a recipe?"
    a: "A deployed prediction, and a column for each field that the model expects. If the names differ, you connect them in the mapping step."
  - q: "Why score rows in a recipe when the prediction is already on the record page?"
    a: "A record page helps with one record. Scores in a dataset let you sort, filter and chart all records together, for example the deals most at risk."
links:
  - title: "Salesforce Blogger: the predict node in recipes"
    url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
If you have a prediction from Einstein Discovery, a recipe can apply it to every row and save the score as a normal field.

1. Load the dataset you want to score.
2. Add a Transform node and choose **Discovery Predict**.
3. Pick the deployed prediction.
4. Map its fields. The model in the example expects five, such as item, month and promotion. Check each pair, even if the names are the same.
5. Choose how many top predictors to add, up to three, and whether to add improvements. Improvements do not work with every type of model.
6. Click Apply, then add an output node.

The new columns are the score, the main reasons with their effect on it, and the suggested actions.

Only add the reasons if a dashboard shows them. Each one brings more columns.

The scores are as old as the last run. If the model or the data changes, run the recipe again before anybody uses the numbers.
