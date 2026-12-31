---
title: "Choose the root object of a dataset"
nav: "Root object"
description: "The root object decides what one row of a CRM Analytics dataset means. Start from the most detailed object and look up to its parents."
lang: en
section: technical-terms
number: 1
slug: how-to-choose-the-root-object
icon: git-branch
permalink: /en/technical-terms/how-to-choose-the-root-object/
video: "gIba679YfL0"
start: 29
end: 138
moments:
  - at: 29
    label: "What is this dataset about?"
  - at: 57
    label: "Bring the lookup fields"
  - at: 98
    label: "The root decides the grain"
  - at: 124
    label: "When you cannot find an object"
questions:
  - q: "What does the grain of a dataset mean?"
    a: "It is what one row stands for, for example one opportunity or one product line. The root object sets it, and every count and sum depends on it."
  - q: "You start a dataset from Account and cannot add Opportunity. What went wrong?"
    a: "You started too high. Relationships are followed from child to parent, so start from Opportunity and bring in the account fields."
---
Before you create a dataset, finish one sentence: "One row of this dataset is one ...". The word at the end is your root object.

If the business question is about opportunities, the root is Opportunity. If it is about what was sold, the root is the opportunity product. From the root you look up to the parents and add their fields, such as the account name, the industry and the owner.

This gives you the **grain**, the level of detail. It is hard to change later, because every chart built on the dataset depends on it.

A useful sign: you start from Account and cannot find Opportunity in the list. The list shows only parents of the object you chose. You started too high, so go back and begin with the lower object.

Add the lookup fields you expect to need now. You can add a field later in the recipe or dataflow, but the person who builds the dashboard does not always have access to it.
