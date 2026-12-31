---
title: "Create a phone layout for a dashboard"
description: "Create a mobile layout as the last step of dashboard design, remove what a phone does not need, and test it in the CRM Analytics mobile app."
lang: en
section: mobile
number: 1
slug: how-to-create-a-phone-layout
nav: "Phone layout"
icon: smartphone
permalink: /en/mobile/how-to-create-a-phone-layout/
video: "xX95CqeAAwY"
start: 4
end: 207
moments:
  - at: 4
    label: "Why layouts come last"
  - at: 41
    label: "What a phone shows without a layout"
  - at: 97
    label: "Create the phone layout"
  - at: 120
    label: "Remove and move widgets"
  - at: 142
    label: "Check it on the phone"
  - at: 164
    label: "The desktop layout stays the same"
questions:
  - q: "How does CRM Analytics decide which dashboard layout to show?"
    a: "It compares the device with the device properties of each layout and takes the one with the most matching properties. If none fits, it uses the first layout, normally Default."
  - q: "If you delete a widget from the phone layout, is it gone from the desktop?"
    a: "No. It is removed only from that layout. You can bring it back from the list of unused widgets."
links:
  - title: "Trailhead: Take CRM Analytics On the Go With Mobile Dashboards"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_take_analytics_on_the_go
---
A dashboard without a phone layout still opens on a phone. The app arranges the widgets by itself, but the result is often crowded.

Make it the last step. After you have two layouts, a new chart has to be placed in both by hand.

1. In edit mode, open the layout menu at the top and choose **Manage Layouts**.
2. Create a new layout for phones and give it a name. It starts as a copy of your default one.
3. Remove what a phone user does not need, such as extra links or a date filter.
4. Move and resize the rest, with the most important number first.
5. Save, then open the dashboard in the mobile app on a real phone. Pull down to refresh if you still see the old version.

Removing a widget here does not touch the desktop layout.

If the phone shows the wrong layout, check the device properties of each one. The layout with the most matching properties wins.
