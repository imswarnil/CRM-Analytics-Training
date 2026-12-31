---
title: "Show and hide a table with dashboard pages"
nav: "Show and hide a table"
description: "Link two dashboard pages with Show Details and Hide Details buttons, so a table seems to open and close. Then test both buttons in preview."
lang: en
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: /en/dashboard-pages/how-to-show-and-hide-a-table/
video: "eBN3EyA-wN8"
start: 218
end: 335
moments:
  - at: 218
    label: "Make room for the second button"
  - at: 245
    label: "Link Details back to Summary"
  - at: 258
    label: "Test both buttons in preview"
  - at: 300
    label: "Make an image clickable"
questions:
  - q: "How do you show or hide a widget on a dashboard without writing code?"
    a: "Make two pages that are the same except for that widget, and connect them with link widgets that go to a page in the layout."
  - q: "How do you make a picture on a dashboard open another page?"
    a: "Put the picture as the background of a container and place a transparent link widget on top of it. The user clicks the link but sees the picture."
snippets:
  - title: "A link widget that opens another page (dashboard JSON)"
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
links:
  - title: "Salesforce Developers: dashboard JSON example"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
Both pages exist now. What is missing is the way between them.

1. On **Summary**, select the link widget, choose **Page in Layout** as the destination and pick **Details**.
2. Open **Details**. Keep the table and move the widgets down to make space for a button.
3. Add a link widget with the text "Hide Details" and send it to **Summary**.
4. Preview the dashboard and press both buttons.

Place the two buttons in exactly the same spot. Then the eye sees one button that changes its text, and the table seems to open and close.

If a button does nothing, check its destination first. A new link widget has no page set, and that is easy to forget on the second page.

The same idea works with a picture. Give a container a background image, lay a transparent link over it, and a click on the image takes the user where you want.
