---
title: "Show the logged-in user's name on a dashboard"
description: "Query the User object for the person who is looking at the dashboard, then show the name in a text widget with a result binding. No click is needed."
lang: en
section: bindings
number: 28
slug: how-to-show-the-user-name
nav: "Greet the user"
icon: user-check
permalink: /en/bindings/how-to-show-the-user-name/
video: "-PB3oVmmQy8"
start: 1544
end: 1975
moments:
  - at: 1544
    label: "The plan: one user, one text"
  - at: 1625
    label: "Add the text widget"
  - at: 1653
    label: "Create a Salesforce Direct query"
  - at: 1739
    label: "Filter on the logged-in user"
  - at: 1855
    label: "Open the text in the editor"
  - at: 1893
    label: "Bind the name"
questions:
  - q: "With whose access does a direct query on the User object run?"
    a: "With the access of the person who is viewing the dashboard, not of the Integration User. Someone without access to a field will not see its value."
  - q: "Why does the greeting use .result and not .selection?"
    a: "Nobody clicks on the user query. It runs when the dashboard opens and returns one row, so the binding takes the name from the result."
  - q: "Why do you put no extra quotes around a binding in a text widget?"
    a: "It is placed inside text that already has quotes. Extra quotes would break the JSON or show on the page."
snippets:
  - title: "The direct query for one user"
    lang: text
    code: |
      SELECT Id, Name, Username
      FROM User
      WHERE Id = '!{User.Id}'
  - title: "The text widget"
    lang: json
    code: |
      "text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"
---
"Hi Maria, here are your KPIs" is a small detail that people like, and it is a good first result binding.

1. Create a query and choose **Salesforce Direct** with the User object. This is a live query, not a dataset.
2. Switch to a values table and keep only ID, name and username.
3. Open the query mode and add a condition on the ID. The placeholder with an exclamation mark stands for the logged-in user.
4. Run it. You should get one row, yourself.
5. Add a text widget, select it and open the advanced editor.
6. Create an interaction on the user query: cell, row 0, the name field, result, string.
7. Paste it into the text, between the words.

Test with a second user before you share it. You will see if the name changes and if they have access to the fields.

You can use the same query in a filter, for example to open the dashboard with the user's own country.
