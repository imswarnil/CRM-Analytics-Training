---
title: "Flatten the role hierarchy in a recipe"
nav: "Flatten roles"
description: "Use the Flatten transformation on UserRole to list every role above a role. Learn what the two new columns hold and what including the record itself changes."
lang: en
section: recipes
number: 15
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: /en/recipes/how-to-flatten-the-role-hierarchy/
video: "r3jIhCy0wcw"
start: 35
end: 283
moments:
  - at: 35
    label: "From parent to full path"
  - at: 88
    label: "Load the User Role object"
  - at: 127
    label: "Choose Flatten"
  - at: 153
    label: "Include the record ID or not"
  - at: 178
    label: "Name the two new columns"
  - at: 240
    label: "What the preview shows"
questions:
  - q: "Flatten gives two columns. What is the difference?"
    a: "Hierarchy Nodes is a multi-value field with one ID per ancestor, and a security predicate uses that one. Hierarchy Path is plain text with slashes, for people to read."
  - q: "What changes if you include the record ID in a flattened role hierarchy?"
    a: "Each role is then part of its own list. With a predicate on that list, people in the same role can see each other's records."
links:
  - title: "Salesforce Blogger: flatten an account hierarchy with recipes"
    url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
Role C reports to B, and B to A. Salesforce stores only the direct parent. Security needs the full chain, so A and B can both see what C owns.

1. Create a recipe and load the **User Role** object. You need three fields: ID, name and parent role ID. If it is not in the list, add it to data sync first.
2. Add a Transform node and select the role **ID** column.
3. Click **Flatten** and choose the parent role ID as parent column.
4. Decide whether the role's own ID belongs in the list.
5. Name the two new columns and click Apply.

One column is the multi-value list. The other is the same chain as text, with slashes. The preview may show just one ID in the list. Read the path to check it.

A column of IDs confuses users, so mark it as a system field to hide it.

The same steps work for parent accounts or any object that points to its own parent.
