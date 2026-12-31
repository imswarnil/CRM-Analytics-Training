---
title: "Analytics settings in Salesforce Setup"
description: "Find Analytics settings in Salesforce Setup, turn features on or off, and test beta features in a sandbox before production."
lang: en
section: crm-analytics-setup
number: 5
slug: analytics-settings
nav: "Analytics settings"
icon: settings
permalink: /en/crm-analytics-setup/analytics-settings/
video: "0UrasqsdHXU"
start: 312
end: 366
moments:
  - at: 312
    label: "Open Analytics settings"
  - at: 326
    label: "Turn features on or off"
  - at: 342
    label: "Try beta features in a sandbox"
questions:
  - q: "How do you turn on CRM Analytics in an org?"
    a: "In Setup, search for Analytics, open Getting Started and enable CRM Analytics. Then assign licenses and permission sets to users."
  - q: "Why test analytics settings in a sandbox first?"
    a: "Some settings turn on beta features or change how data is loaded. A sandbox shows the effect before real users and dashboards depend on it."
---
The last part of the first setup is the settings page. In Salesforce Setup, search for Analytics and open Settings. You get a list of features with checkboxes.

These choices belong to one org. What you turn on in a sandbox does not turn itself on in production, so note each change and repeat it there on purpose.

Go through the list once at the start of a project:

1. Read what each option does.
2. Leave off what the project does not need. Output connections, for example, send data out of the system, so somebody should decide that they are wanted.
3. Try beta features in a sandbox first. In spring 2021, writing queries in SQL was one of them.

The features and their beta labels have changed since the recording, so read your own page and not the one in the video. If a menu or connector from a tutorial is missing in your org, this page is a good place to look.
