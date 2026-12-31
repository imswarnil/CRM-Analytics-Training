---
title: "Format a chart: theme, titles and reference line"
nav: "Theme and target line"
description: "Make a bar chart easy to read: match the theme to the background, remove titles and legends you do not need, and add a red line for the target."
lang: en
section: designing-dashboards
number: 6
slug: format-a-chart
icon: paintbrush
permalink: /en/designing-dashboards/format-a-chart/
video: "pBkGxhKw5p4"
start: 1007
end: 1148
moments:
  - at: 1007
    label: "Give the chart a title"
  - at: 1025
    label: "Remove the axis title and legend"
  - at: 1053
    label: "Theme and background go together"
  - at: 1097
    label: "Add a reference line"
  - at: 1129
    label: "Rename the measure on the axis"
questions:
  - q: "How do you show a sales target on a bar chart?"
    a: "Add a reference line on the axis of the measure, with a value, a label and a color. A binding can make the value change with a selection."
  - q: "You set a dark background and the labels disappeared. What happened?"
    a: "The chart still uses a light theme, so its text is dark. Choose the dark theme, or a light background."
links:
  - title: "Trailhead: Make Dashboard Widgets Interactive"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
A new chart shows more than people need. Clean it up in the widget properties.

- **Title.** Write what the chart shows, for example "Amount by opportunity".
- **Y-axis title.** Hide it when the chart title already says it.
- **Legend.** Hide it when there is only one measure.
- **Measure label.** Change "Sum of Amount" on the axis to a word your users say, such as "Opportunity amount".

**Theme and background** are two settings that belong together. The background is the color behind the widget. The theme sets the color of the text and the bars. If you make the background dark and keep a light theme, the labels are almost impossible to read. Change both.

**A reference line** turns a list of bars into an answer. In the x-axis settings add one at 5 million, call it "Goal" and make it red. Everyone sees at once which deals pass it.

Remember that the line is a fixed number. When the goal changes, somebody has to update it.
