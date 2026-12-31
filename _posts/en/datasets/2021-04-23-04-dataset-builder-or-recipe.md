---
title: "Dataset builder or recipe: plan your dataset"
nav: "Plan the root object"
description: "Choose between the dataset builder and a recipe, then pick the object your dataset is about. That first choice decides what each row means."
lang: en
section: datasets
number: 4
slug: dataset-builder-or-recipe
icon: git-branch
permalink: /en/datasets/dataset-builder-or-recipe/
video: "-0mp2mUjyVI"
start: 699
end: 942
moments:
  - at: 699
    label: "Two tools for Salesforce data"
  - at: 748
    label: "What the builder works out for you"
  - at: 789
    label: "Start from business questions"
  - at: 857
    label: "Choose the object to start from"
  - at: 901
    label: "Why an account cannot reach opportunities"
questions:
  - q: "Which object do you start with when you build a dataset?"
    a: "The object the dataset is about, at the lowest level of detail you need. For opportunity questions start with Opportunity, then look up to Account and User."
  - q: "What does the dataset builder do that a recipe does not?"
    a: "It reads the relationships in Salesforce and offers the parent objects with the keys already matched. It writes its steps to a dataflow. In a recipe you choose the objects and check the join keys yourself."
---
Two tools can combine Salesforce objects. The **dataset builder** knows the relationships in your org and suggests the next object, then saves its steps in a dataflow. A **recipe** is a visual canvas where you pick the objects and say how they connect. New work belongs in recipes, but the builder is a good way to learn how objects relate.

Whichever you use, plan first. Write down the questions people ask: how much did each owner close, in which industry, in which state? Those questions tell you the subject and the fields.

Next, choose the root object, the thing one row stands for. For sales questions that is the opportunity. From there you look up to its account and its owner, because each opportunity has one of each.

Starting from the wrong end is the classic error. An account sits above its opportunities, so a lookup from the account cannot bring them all in. Pick the lowest object first and work upwards.
