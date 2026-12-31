---
title: "Einstein Discovery terms: a short glossary"
nav: "Glossary of terms"
description: "Simple meanings for binning, features, outliers, strong indicators, collinearity, data leakage, segments and terminal state."
lang: en
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: /en/einstein-discovery/terms-explained/
video: "8j8znCSR_SU"
start: 1791
end: 2098
moments:
  - at: 1809
    label: "Data preparation words"
  - at: 1840
    label: "Inputs, categories and features"
  - at: 1910
    label: "Binning and grain"
  - at: 1943
    label: "Outliers and strong indicators"
  - at: 1978
    label: "Collinearity and leakage"
  - at: 2020
    label: "Words for predictions"
questions:
  - q: "What is one-hot encoding, and do you have to do it for Einstein Discovery?"
    a: "It turns each value of a text column into its own yes or no column, so a model can use it. Einstein Discovery does this for you."
  - q: "How should you treat outliers before you build a model?"
    a: "First check whether they are errors or real. Three deals of 20 million among deals below 1 million can pull the averages, so you may filter them out or give them a separate model."
  - q: "What is field mapping when you deploy a model?"
    a: "You connect each input of the model to a Salesforce field. If inputs are missing or mapped to the wrong field, the score gets less accurate."
links:
  - title: "Trailhead: Get to know Einstein Discovery"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**Preparing data**
- **Derived field:** one you create, such as a duration or a flag.
- **Grain:** what one row stands for.

**Building**
- **Input and output:** the fields that may have an influence, and the result you want to change.
- **Categorical variable:** a text column, called a dimension in CRM Analytics.
- **Feature:** an input for the model. For a text column, each value, such as one region, counts as its own feature.
- **Binning:** putting numbers into ranges.
- **Outlier:** a value far away from the rest.
- **Strong indicator:** a field that almost gives the answer away.
- **Collinearity:** two inputs say nearly the same, like district and postal code.
- **Data leakage:** an input contains information from after the event.

**Using**
- **Segment:** a group of records with its own model.
- **Terminal state:** the point where the real result is known, such as a closed deal.

People often mix up the last two in the second group. Collinearity makes reasons hard to separate. Leakage makes the whole model wrong for new records.
