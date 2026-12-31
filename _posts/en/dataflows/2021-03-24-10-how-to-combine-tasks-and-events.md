---
title: "Build an activities dataset with append"
description: "Salesforce keeps activities in two objects, Task and Event. Read both, give them the same fields, and append them into one activities dataset."
lang: en
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: "Append tasks and events"
icon: list-plus
permalink: /en/dataflows/how-to-combine-tasks-and-events/
video: "RMf50gmKnng"
start: 426
end: 579
moments:
  - at: 430
    label: "Why activities need two objects"
  - at: 457
    label: "Use the sales app as an example"
  - at: 484
    label: "Find the event nodes"
  - at: 512
    label: "Tasks, then append"
  - at: 546
    label: "The five nodes you need"
questions:
  - q: "How do you build one dataset with all Salesforce activities?"
    a: "Read Task and Event with two digest nodes, add matching fields to each, append them, and register the result. Add a type field so you can still tell them apart."
  - q: "Two sources have different columns. What do you do before you append them?"
    a: "Give both the same field names and types, and fill the missing ones with a fixed value. In a dataflow you can also allow a disjoint schema, which leaves the missing values empty."
snippets:
  - title: "Append two sources"
    lang: json
    code: |
      {
        "Append_Activities": {
          "action": "append",
          "parameters": {
            "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
          }
        }
      }
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"Show me all activities" is one of the most common requests, and there is no single Activity object to read. Calls and to-dos are in Task. Meetings are in Event. You have to bring them together.

It takes five nodes:

1. Read Event.
2. Read Task.
3. Add fields to Event.
4. Add fields to Task.
5. Append the two.

Steps 3 and 4 are the real work. Both sides should have the same columns with the same names. Add a field that says "Task" or "Event", or you cannot separate them later. After the append, you can look up the owner, or join the result to accounts and opportunities.

You do not have to invent this. Create the Sales Analytics app from its template, open its dataflow and search for "event". The nodes are there with all their fields, and you can copy them from the JSON view. It is worth doing even if nobody will use the app itself.
