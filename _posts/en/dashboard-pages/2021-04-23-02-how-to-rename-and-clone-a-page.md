---
title: Rename and clone a dashboard page
nav: Rename and clone a page
description: Rename the first dashboard page, clone it with all its widgets in place, remove the table from one copy, and link Summary to Details.
lang: en
section: dashboard-pages
number: 2
slug: how-to-rename-and-clone-a-page
icon: copy
permalink: "/en/dashboard-pages/how-to-rename-and-clone-a-page/"
video: eBN3EyA-wN8
start: 98.0
end: 224.3
moments:
- at: 98
  label: The dashboard before the change
- at: 120
  label: Rename the page to Summary
- at: 134
  label: Clone it as Details
- at: 160
  label: Delete the table and add a link
- at: 187
  label: Put an icon in the button
- at: 212
  label: Link the button to Details
questions:
- q: Why clone a page instead of adding an empty one?
  a: The clone keeps every widget in the same position. When the user moves between the two pages, only the part you changed seems to move.
- q: You need the same filter on several dashboard pages. What do you do?
  a: Put the filter widget on each page and let the copies use the same query. The selection then stays the same when the user changes page.
snippets:
- title: A link widget that opens another page (dashboard JSON)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
---
The start is one page with two widgets on top, a values table in the middle and a chart below it. The goal is a summary page without the table and a details page with it.

1. Open the menu on the page tab, which is called Untitled at first, and rename it **Summary**.
2. Open the menu again and choose to clone the page. The copy has the same widgets in the same places.
3. Rename the copy **Details**.
4. Go back to **Summary**, select the values table and delete it.
5. Drag in a **Link** widget and move the other widgets up to fill the gap.
6. Write the button text, for example "Show Details". A pasted emoji works as an icon.
7. Set the destination of the link to **Page in Layout** and pick **Details**.

Clone before you start deleting. If you build the second page from nothing, small differences in position make the screen jump when people move between pages.

Check which tab you are on before you delete the table. At that moment both pages look the same.
