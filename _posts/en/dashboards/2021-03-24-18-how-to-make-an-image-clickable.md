---
title: "Make an image clickable on a dashboard"
nav: "Clickable logo or image"
description: "An invisible link on top of an image works like a button. Build it with a container background, then test that the selection reaches the target."
lang: en
section: dashboards
number: 18
slug: how-to-make-an-image-clickable
icon: image-play
permalink: /en/dashboards/how-to-make-an-image-clickable/
video: "947dd51bXE4"
start: 1418
end: 1586
moments:
  - at: 1418
    label: "An image that works as a link"
  - at: 1430
    label: "Put the image in a container"
  - at: 1442
    label: "Place a link on top"
  - at: 1468
    label: "Make the link invisible"
  - at: 1496
    label: "Test it in preview"
  - at: 1549
    label: "Check that the filter arrives"
  - at: 1562
    label: "Return to the initial view"
questions:
  - q: "Why put the image in a container and not in an image widget?"
    a: "Widgets cannot normally overlap on the canvas. A container can hold a background image and still have another widget, here the link, inside it."
  - q: "A link widget opens nothing. What do you check first?"
    a: "Whether a target dashboard is really selected. The type can be set to saved dashboard while the dashboard itself is still empty."
  - q: "How does a user clear all selections at once?"
    a: "With the Return to Initial View button. It resets selections and filters to the state in which the dashboard was saved."
links:
  - title: "Trailhead: Make Dashboard Widgets Interactive"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
You want a logo that opens another dashboard. The trick is an image with an invisible link on top.

1. Add a container and set the picture as its background image. Let it fit the height.
2. Put a link widget inside the container and make it as large as the picture.
3. Choose the target dashboard in the link.
4. Set the background color of the link to custom and move the transparency to the end.
5. Do the same with its text color.

In preview you see only the picture, but a click opens the dashboard.

Test every link. In the video one does nothing at first, because no dashboard was selected as its target. Once that is fixed, the chosen opportunity stays selected on the second dashboard.

To clear your clicks and start again, use **Return to Initial View**.

An invisible link has one weakness: nobody knows it is there. Use it where people expect a click, such as a logo or an icon.
