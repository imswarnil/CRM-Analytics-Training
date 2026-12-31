---
title: "Why dashboard pages make CRM Analytics faster"
nav: "Why use pages"
description: "Pages split a CRM Analytics dashboard so only the queries of the open page run. See when to use them, and the limit of 20 pages."
lang: en
section: dashboard-pages
number: 1
slug: faster-dashboards
icon: gauge
permalink: /en/dashboard-pages/faster-dashboards/
video: "eBN3EyA-wN8"
start: 4
end: 93
moments:
  - at: 15
    label: "Queries run page by page"
  - at: 44
    label: "Show and hide widgets"
  - at: 56
    label: "The limit of 20 pages"
questions:
  - q: "A dashboard with 40 queries opens slowly. How can pages help?"
    a: "Move the widgets that are not needed first to other pages. Only the queries behind the visible page run when it opens, so the first page has less to wait for."
  - q: "What can you do with pages besides splitting a long dashboard?"
    a: "You can fake show and hide. Two pages with the same layout, one with a table and one without it, look like one dashboard that opens and closes the table."
---
A dashboard page works like a tab inside one dashboard. There are two good reasons to use pages.

**Speed.** Every chart, table and number has a query behind it. With 40 queries on one page, all of them start when the dashboard opens. Put 15 on the first page and 25 on the second, and a user who opens the dashboard waits only for the first 15.

**Showing and hiding.** Pages can also act as two states of the same screen. One page has the detail table, the other does not, and a button moves between them. To the user it looks like one dashboard that changes.

A dashboard can have up to 20 pages. That is a limit, not a target. If you need many more, the content probably answers several different questions and should be several dashboards linked together.

Put what people need every day on the first page. The details can wait on a page that is opened only when someone asks for them.
