---
title: "Flatten a role hierarchy: how it works"
description: "The flatten node writes every manager above a role into one field. See how a parent and child table becomes a path, and why row-level security needs it."
lang: en
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: "Flatten a hierarchy"
icon: network
permalink: /en/dataflows/how-to-flatten-a-role-hierarchy/
video: "RMf50gmKnng"
start: 926
end: 1210
moments:
  - at: 930
    label: "When you need flatten"
  - at: 976
    label: "A small hierarchy on paper"
  - at: 1017
    label: "The same hierarchy as a table"
  - at: 1046
    label: "What flatten adds"
  - at: 1121
    label: "Join the path to your dataset"
  - at: 1169
    label: "How managers see their team's rows"
questions:
  - q: "What does the flatten transformation do?"
    a: "It reads a table of nodes and parents and gives each node two new fields: a multi-value list of everyone above it, and the same path as text."
  - q: "How do you let managers see the records of everyone below them?"
    a: "Flatten the role hierarchy, join the roles to each record's owner, and write a security predicate that checks if the user's role is in that list."
  - q: "Which hierarchies other than roles can you flatten?"
    a: "Any with a parent field, such as parent accounts, product families or territories."
snippets:
  - title: "Flatten the user roles"
    lang: json
    code: |
      {
        "Flatten_UserRole": {
          "action": "flatten",
          "parameters": {
            "source": "Extract_UserRole",
            "self_field": "Id",
            "parent_field": "ParentRoleId",
            "multi_field": "Roles",
            "path_field": "RolePath",
            "include_self_id": false
          }
        }
      }
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
In Salesforce, each role knows only its direct parent. A table says that Z reports to V, and V to M, but no row says that Z is also under M.

Flatten climbs that ladder and writes the whole path in one row. For Z the result is "V, M". For a role at the top there is nobody above.

It becomes useful when you join it to your data:

1. Read and flatten the user roles.
2. Join the result to users by role.
3. Join users to opportunities by owner.

Now every opportunity carries the list of roles above its owner. M may own no deals at all, but M's role is on each row of the team, so a security rule can let M see them.

One setting causes confusion. By default, the list has only the roles above, not the role itself. Turn on **Include self ID** if you need both, or add the record owner to your security rule.
