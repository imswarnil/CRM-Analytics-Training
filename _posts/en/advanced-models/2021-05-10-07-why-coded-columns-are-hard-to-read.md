---
title: "Why coded columns make Einstein Discovery hard to read"
nav: "Avoid coded columns"
description: "Codes such as CP or PSEC make insights unreadable, and a code next to its label counts one thing twice. Learn what to check before you train."
lang: en
section: advanced-models
number: 7
slug: why-coded-columns-are-hard-to-read
icon: tags
permalink: /en/advanced-models/why-coded-columns-are-hard-to-read/
video: "OIrIw3kVJ9c"
start: 888
end: 1010
moments:
  - at: 888
    label: "Too many bars to read"
  - at: 911
    label: "An insight nobody understands"
  - at: 937
    label: "VCode explains 0.6%"
  - at: 966
    label: "Vertical explains 0.6% too"
questions:
  - q: "A dataset has both an industry code and an industry name. Which do you keep?"
    a: "The name. Both hold the same information, but only the name makes sense to the people who read the insights."
  - q: "How do you handle a text column with hundreds of values?"
    a: "Group rare values into Other, or use a higher level such as country instead of city. Leave the column out if it is really an ID."
links:
  - title: "Trailhead: Create a Model"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
The story now talks about VCode. One insight says that a certain code does worse in March. You may be able to guess what the code means, but most readers cannot, and they will not act on something they do not understand.

Further down, VCode explains 0.6% of the variation. A little later, vertical also explains 0.6%. The values match too: CP is consumer products, PSEC is public sector. The dataset holds a code and its label, which is the same fact twice.

This is a pattern you can learn to see. When two insights close to each other have the same percentage, compare the columns behind them.

Before you train a model:

- replace codes with labels in the recipe
- keep one column for each fact
- group values that appear only a few times

The last point also keeps charts readable. With close to a hundred bars, you can hardly point the mouse at the right one.
