---
title: "Add a US state map to a CRM Analytics dashboard"
nav: "Map of US states"
description: "Create the query and the chart in one go, switch from bars to a map, change World Countries to US States and turn on auto zoom for clicks."
lang: en
section: designing-dashboards
number: 7
slug: amount-by-state
icon: map-pinned
permalink: /en/designing-dashboards/amount-by-state/
video: "pBkGxhKw5p4"
start: 1148
end: 1320
moments:
  - at: 1148
    label: "The usual way to add a chart"
  - at: 1184
    label: "Two steps in one click"
  - at: 1196
    label: "Sum of amount by billing state"
  - at: 1224
    label: "Find the map chart"
  - at: 1250
    label: "Change the map to US states"
  - at: 1291
    label: "Theme, background and legend"
questions:
  - q: "You choose a map chart for US states and it stays empty. What do you check?"
    a: "The map type. It starts with world countries, so set it to US states. Then check the values in the state field."
  - q: "What is the quick way to add a new chart to a dashboard?"
    a: "Drag a chart widget to the canvas and click the button in its center. You build the query there, and it is connected to the widget when you press Done."
---
Most of the time you will not create the query first. Drag a chart widget onto the canvas and click the button in the middle of it. The query editor opens.

For a map of amounts by state:

1. Name the query "Amount by state".
2. Use the sum of amount, grouped by billing state.
3. Open the chart list. The suggestions may already offer a map, because the values look like states. If not, scroll to the maps section.
4. Open the formatting options and find the map settings. Change the type from world countries to **US states**.
5. Turn on **Auto Zoom** and press Done.

Then style the widget like the others: a title, the dark theme with a dark background, and no legend.

Step 4 is the one people forget. The world map is the default, so states find no place on it and the map looks broken although the query is right.
