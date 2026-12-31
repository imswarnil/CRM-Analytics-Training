---
title: "Create the training dataset from a Salesforce object"
nav: "Build the dataset"
description: "Turn a synced Salesforce object into a training dataset with a short recipe: one input, the fields you need, and one output. Then check that it ran."
lang: en
section: einstein-discovery-stories
number: 2
slug: build-dataset
icon: database-zap
permalink: /en/einstein-discovery-stories/build-dataset/
video: "yys0c9zPyj4"
start: 445
end: 707
moments:
  - at: 445
    label: "Create a dataset in Analytics Studio"
  - at: 463
    label: "Why a recipe"
  - at: 532
    label: "Pick the synced object"
  - at: 571
    label: "Choose the fields"
  - at: 583
    label: "Where you would add more data"
  - at: 637
    label: "Add the output and save"
questions:
  - q: "You get no rows from a Salesforce object in a recipe. What do you check first?"
    a: "Check that the object is in the data sync and that the sync has run. A recipe that uses a connected object reads the synced copy, not the live object."
  - q: "When does a training dataset need more than one object?"
    a: "When the reasons for the result are stored elsewhere. To predict a deal you may need the account's industry, the owner and the number of activities, so you join them to the opportunity."
---
The CSV was fine for a first test. This time the data comes from a Salesforce object, because the prediction will go back to the same object later.

1. Run the data sync, so CRM Analytics has a fresh copy of the object.
2. In Analytics Studio choose **Create**, then **Dataset**, and start a new recipe.
3. Select Daily Sales from the connected objects and keep the fields you need. An ID or record number does not help a model.
4. Add an output node and give the dataset a clear name, for example with the month in it.
5. Save and run the recipe. Look at the job in Data Manager until it is done.

This recipe has no steps between input and output, because the example is simple. In a real project the middle is where the work is: joining accounts and users, or adding a flag for the weeks when a promotion ran.

If the object is missing or empty, check the sync first.
