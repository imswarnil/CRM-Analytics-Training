---
title: "Get a table as CSV by email"
description: "Subscribe to a dashboard table and its rows arrive as a CSV file attached to the scheduled email. It needs an extra permission and has limits."
lang: en
section: share-dashboards
number: 7
slug: how-to-get-a-table-as-csv-by-email
nav: "Tables by email"
icon: file-spreadsheet
permalink: /en/share-dashboards/how-to-get-a-table-as-csv-by-email/
video: "O3VOuWrCsIY"
start: 996
end: 1143
moments:
  - at: 996
    label: "Tables work differently"
  - at: 1037
    label: "The extra permission"
  - at: 1076
    label: "A CSV file in the email"
  - at: 1100
    label: "File size and table limits"
questions:
  - q: "A user can subscribe to charts but not to tables. What is missing?"
    a: "Tables send real data out of the org, so they need more than the subscribe permission. Add the Download CRM Analytics Data permission through a permission set."
  - q: "What risk do you raise before you allow table subscriptions?"
    a: "The CSV leaves Salesforce and can be forwarded to anyone, so app sharing no longer protects it. Give the permission only to people who need it and keep sensitive fields out of the table."
---
You can subscribe to a table as well as a chart, but the result is different. A chart arrives as a picture. A table arrives as a **CSV file** attached to the email, with the data inside.

Because rows leave the org, the normal subscription permission is not enough. If the subscribe option is missing on a table:

1. In Setup, create a small permission set just for this.
2. Turn on the extra permission.
3. Assign it to the users who need the file.
4. Ask them to refresh and open the table's menu again.

The video shows a permission named for table subscriptions. Trailhead now lists **Download CRM Analytics Data** as the one you need.

There are limits. The video gives about 3 MB for each file, plus a limit on tables in one subscription. Check Salesforce Help for today's numbers before you promise it to a team.

If someone wants a full export every night, use an output connection or another integration.
