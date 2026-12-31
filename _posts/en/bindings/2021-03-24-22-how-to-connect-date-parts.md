---
title: "Connect date parts between two datasets"
description: "The date filter works on both datasets, but a click on a month bar does not. Connect the year and month fields that the chart really sends."
lang: en
section: bindings
number: 22
slug: how-to-connect-date-parts
nav: "Connect date parts"
icon: calendar-range
permalink: /en/bindings/how-to-connect-date-parts/
video: "_PUHjhqmH9I"
start: 710
end: 1018
moments:
  - at: 710
    label: "Prepare date parts in the data"
  - at: 784
    label: "Connected dates and the date filter"
  - at: 828
    label: "A click on a month does nothing"
  - at: 856
    label: "The real name of a date group"
  - at: 894
    label: "Edit the connection in the JSON"
  - at: 984
    label: "Test the click"
questions:
  - q: "Two datasets are connected on Close Date, but a click on a month bar does not filter the other chart. Why?"
    a: "The chart sends the combined year and month field, not the date. That combined field needs its own connection."
  - q: "Where should you calculate a date bucket such as \"This week\" or \"Late\"?"
    a: "In the recipe or dataflow. It becomes a normal field that everybody can filter by, and no binding is needed."
snippets:
  - title: "A connection on year and month"
    lang: json
    code: |
      "dataSourceLinks": [
        {
          "label": "Close month",
          "name": "Link_Close_Month",
          "fields": [
            {
              "dataSourceName": "opportunities",
              "dataSourceType": "saql",
              "fieldName": "CloseDate_Year~~~CloseDate_Month"
            },
            {
              "dataSourceName": "opportunity_products",
              "dataSourceType": "saql",
              "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
            }
          ]
        }
      ]
---
Two datasets are connected on the close date. The date filter at the top changes both charts, as expected. But a click on one month bar changes only its own dataset.

The reason is what the chart sends. A chart grouped by year and month does not send a date. It sends a combined field with three tildes in the middle, `CloseDate_Year~~~CloseDate_Month`. Your connection does not contain it.

1. Look at the query of the chart and copy the name of the date group.
2. Open the JSON and find `dataSourceLinks`.
3. Copy the connection for the date and paste it as a new one.
4. In the copy, use the year and month name for each dataset.

Keep the original as well. The date filter still needs it. The video changes it directly to save time.

If a chart groups by quarter, make a connection for the quarter name. For your own date groups, add a field in the recipe and connect that.
