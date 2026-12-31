---
title: "Show a dashboard in the Salesforce mobile app"
description: "Switch the record page to its phone view, add the dashboard component again and set its filters. The app then uses the dashboard's mobile layout."
lang: en
section: embed-dashboards
number: 4
slug: how-to-show-one-in-the-salesforce-app
nav: "On the phone page"
icon: tablet-smartphone
permalink: /en/embed-dashboards/how-to-show-one-in-the-salesforce-app/
video: "keuwXKOcp1g"
start: 436
end: 643
moments:
  - at: 436
    label: "Desktop and phone are separate"
  - at: 452
    label: "Salesforce app or Analytics app?"
  - at: 502
    label: "Add the component to the phone page"
  - at: 535
    label: "The mobile layout is used"
  - at: 570
    label: "Layouts for iOS and Android"
  - at: 596
    label: "Check the result"
questions:
  - q: "The dashboard is on the account page on a computer but missing on the phone. Why?"
    a: "The phone view of the page is set up separately. Switch Lightning App Builder to phone, add the component there and set the filters again."
  - q: "Which dashboard layout appears in the Salesforce mobile app?"
    a: "The layout whose device properties match the phone. The preview in Lightning App Builder may show another one, so check on a real phone."
---
A dashboard you added to the desktop page does not appear on phones by itself. The phone view is a separate setup.

First be clear which app you mean. The **CRM Analytics app** is for exploring dashboards and data. The **Salesforce app** is where people work with records. Here the dashboard appears on the account inside the Salesforce app, where users can tap and expand charts but do less than in the Analytics app.

1. Edit the account page and switch the view from desktop to phone.
2. Drag the dashboard component onto the phone page.
3. Add the filters again, one for each dataset. They are not copied from the desktop.
4. Save, and check on a real phone.

If the dashboard has a mobile layout, the phone uses it, although the page editor may show the desktop one. You can keep one layout for iOS and another for Android by setting the platform on each.

Then open an account and confirm that only its opportunities appear.
