---
title: "Calculate opportunity age in a dataflow"
description: "Calculate how many days a deal has been open with daysBetween, add the date of the last run, then connect the new node and run the dataflow without errors."
lang: en
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: "Opportunity age in days"
icon: calendar-clock
permalink: /en/dataflows/how-to-calculate-opportunity-age/
video: "fiVVRLc58Yw"
start: 892
end: 1110
moments:
  - at: 892
    label: "Create a numeric age field"
  - at: 918
    label: "How daysBetween reads dates"
  - at: 976
    label: "Precision, scale and default value"
  - at: 1010
    label: "Add the date of the run"
  - at: 1058
    label: "Connect the new node and run"
questions:
  - q: "How do you calculate the age of an open opportunity in SAQL?"
    a: "Use daysBetween with the created date and now(). Convert the created date first, for example toDate(CreatedDate_sec_epoch)."
  - q: "What are precision and scale on a numeric field?"
    a: "Precision is the total number of digits the field can hold. Scale is how many of them come after the decimal point."
  - q: "A dataflow fails on a new date field. What do you check first?"
    a: "The date format. It must match the way the value is written, including the time part if there is one."
snippets:
  - title: "Days open, for open and closed deals"
    lang: saql
    code: |
      case
        when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
          then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
        else daysBetween(toDate(CreatedDate_sec_epoch), now())
      end
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
For a closed deal, count from the created date to the close date. For an open one, count from the created date to today.

There are two ways to give `daysBetween` a date. You can use the field that ends in `_sec_epoch`, which is the date as a number. Or you can convert the text yourself, and then the format must match exactly. A created date has a time in it. A close date does not.

Set the type to Numeric, with a scale of 0 because you want whole days, and a default of 0.

The third field stores the time of the run. Put it on a dashboard to show how old the data is. A date field needs a format, and the editor does not check it.

Now connect the node. Open the register node and change its source, or drag the arrow, but be careful because the delete button is close. Update the dataflow and run it after each small change.
