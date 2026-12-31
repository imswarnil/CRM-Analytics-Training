---
title: "Join objects in a recipe and save the dataset"
nav: "Join and save the output"
description: "Connect Opportunity to Account and User in a recipe, correct the wrong join key it suggests, and add the output node that creates the dataset."
lang: en
section: datasets
number: 8
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: /en/datasets/how-to-join-objects-in-a-recipe/
video: "-0mp2mUjyVI"
start: 1883
end: 2271
moments:
  - at: 1883
    label: "Drag Account onto Opportunity"
  - at: 1922
    label: "Choose the join type"
  - at: 1951
    label: "Check keys and prefixes"
  - at: 2035
    label: "Fix the wrong User key"
  - at: 2090
    label: "Add the output node"
  - at: 2155
    label: "Save and run"
questions:
  - q: "A recipe runs without errors but creates no dataset. What is missing?"
    a: "An output node. The steps only prepare data in the recipe until an output node writes it to a dataset or an output connection."
  - q: "Which keys join Opportunity to its owner?"
    a: "OwnerId on Opportunity and Id on User. Check this yourself, because a suggested key can be wrong even when the preview shows rows."
  - q: "Why do fields get a prefix such as Account after a join?"
    a: "Two objects often share field names like Id and Name. The prefix keeps them apart and shows where a field came from."
---
Keep Opportunity as the base, because one row should stay one opportunity.

1. Drag Opportunity and Account together on the canvas and choose to join them. Opportunity must be the left side.
2. Set the join type to **Lookup**. It adds account fields without adding rows.
3. Check the keys: `AccountId` on the left, `Id` on the right. Apply.
4. Add User to the result in the same way, with `OwnerId` on the left.
5. Add an **Output** node, name the dataset, choose its app and apply.
6. Save and run the recipe.

Read the suggested keys each time. In the video the recipe matches the opportunity's own ID with the user's ID, which can never be right. Nothing stops you from saving that; the owner columns would simply be empty.

Fields from the right side get a prefix, so names do not clash. Hiding a column in the preview is different from removing it from the result.

Without an output node, all this work stays inside the recipe.
