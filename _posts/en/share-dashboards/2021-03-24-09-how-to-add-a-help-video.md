---
title: "Add a help video link to a dashboard widget"
description: "Use the onboarding settings of a widget to add a help link or a YouTube video. Users open it from Learn in the widget menu. Use the embed address."
lang: en
section: share-dashboards
number: 9
slug: how-to-add-a-help-video
nav: "Learning links"
icon: graduation-cap
permalink: /en/share-dashboards/how-to-add-a-help-video/
video: "O3VOuWrCsIY"
start: 1226
end: 1404
moments:
  - at: 1226
    label: "Help inside the dashboard"
  - at: 1263
    label: "Add a title and an address"
  - at: 1287
    label: "What the user sees"
  - at: 1324
    label: "Why a normal YouTube link fails"
  - at: 1366
    label: "Copy the embed address"
questions:
  - q: "Users keep asking how a number is calculated. How do you explain it inside the dashboard?"
    a: "Add a learning link in the widget's onboarding settings that opens a short video or page about the calculation. It stays next to the number, so nobody has to search for a document."
  - q: "A YouTube link in a dashboard shows an empty frame. Why?"
    a: "The normal watch page does not allow itself to be shown inside another site. Use the embed address from Share, then Embed."
snippets:
  - title: "YouTube address that works in a widget"
    lang: text
    code: |
      Does not work: https://www.youtube.com/watch?v=VIDEO_ID
      Works:         https://www.youtube.com/embed/VIDEO_ID
---
New users often do not know what a chart means or how its number is calculated. You can attach the answer to the widget itself.

1. Edit the dashboard and select the widget.
2. In the widget properties, open **Onboarding**.
3. Type a title, for example How we count open deals.
4. Paste the address of a video or a help page, then save.

In view mode the widget menu now has **Learn**. It lists the help items of the dashboard, and a click opens the video.

One thing goes wrong for almost everybody: the normal YouTube address does not work here. You need the embed address. On YouTube, press **Share**, then **Embed**, and copy only the address between the quotes after `src`. Do not paste the whole block of code.

Keep each video short and about one chart. It saves you from answering the same question many times.
