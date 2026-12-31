---
title: "Why embed a dashboard in Salesforce?"
description: "People use analytics more when it sits on the page where they work. See what embedding means and what to prepare for an account page dashboard."
lang: en
section: embed-dashboards
number: 1
slug: why-embed-in-salesforce
nav: "Why embed"
icon: lightbulb
permalink: /en/embed-dashboards/why-embed-in-salesforce/
video: "keuwXKOcp1g"
start: 4
end: 142
moments:
  - at: 4
    label: "Why embedding matters"
  - at: 26
    label: "Example: the map on a plane screen"
  - at: 53
    label: "Insight without another login"
  - at: 87
    label: "The dashboard used in the example"
  - at: 105
    label: "Which page it goes on"
questions:
  - q: "What do you ask before you embed a dashboard on a record page?"
    a: "Who opens that page, what they decide there, and which few numbers help. Also check that these users have a CRM Analytics license and access to the app."
  - q: "Would you embed your full sales dashboard on the account page?"
    a: "Usually not. Build a small one with a few numbers and charts about one account, so it fits the page and loads quickly. Link to the full dashboard for the rest."
---
Most people will not open a separate analytics tool. They have a job to do in Salesforce, and one more tab is one more thing to forget. Embedding puts the dashboard on the page they already use.

Think of the screen on a plane. You choose a film and the flight map is right there in the same system. You did not log in to a map tool.

It works the same way with an account page. A salesperson opens the customer and sees the open deals, the amounts and the trend for that customer. Embedding is one of the surest ways to get a dashboard used.

The example places an opportunity dashboard on the **account** page. It uses three datasets and one direct query, so it also shows how to filter more than one source.

Two jobs follow: put the component on the page, and connect it to the record. If you skip the second, every account shows the same company totals.
