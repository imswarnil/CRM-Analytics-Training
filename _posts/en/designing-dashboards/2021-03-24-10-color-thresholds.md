---
title: "Conditional formatting: red, yellow and green"
nav: "Red, yellow, green"
description: "Set up conditional formatting on a gauge: choose the measure, split it into three bins, pick the colors and name them low, medium and high."
lang: en
section: designing-dashboards
number: 10
slug: color-thresholds
icon: traffic-cone
permalink: /en/designing-dashboards/color-thresholds/
video: "947dd51bXE4"
start: 1
end: 106
moments:
  - at: 1
    label: "Why add colors to a number"
  - at: 15
    label: "Choose the two limits"
  - at: 40
    label: "First bin: below 26 million"
  - at: 54
    label: "Second bin in yellow"
  - at: 78
    label: "Third bin in green"
questions:
  - q: "What do you need to know before you set color limits?"
    a: "What the business calls good and bad, and who decides it. Colors without agreed limits start arguments and do not help anyone act."
  - q: "Is red, yellow and green enough to show a status?"
    a: "Not for everyone, because some people cannot tell red from green. Give each bin a label such as low, medium and high as well."
---
A gauge says 40 million. Is that good? Conditional formatting answers with a color.

1. Select the widget and open **Conditional Formatting** in its properties.
2. Choose the measure, here the sum of amount, and work with bins. A bin is a range of values with its own color.
3. Set the first bin to everything below 26 million, color it red and label it "Low".
4. Add a second bin up to 65 million, in yellow, labeled "Medium".
5. The last bin takes everything above. Make it green and label it "High".
6. Save.

The labels are worth the extra minute. They help people who cannot see the difference between red and green, and they explain the color to a new user.

The limits in the video are for practice. In a real project, ask the owner of the metric for them.

Also remember that limits do not follow a filter. If 65 million is good for the whole company, one region will be red all year.
