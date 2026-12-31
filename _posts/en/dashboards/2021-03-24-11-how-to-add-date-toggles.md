---
title: "Add toggles for this quarter and last year"
nav: "Quarter and year toggles"
description: "Let viewers switch between this quarter and the same quarter last year. Build toggle queries, clone them and stop the buttons from disappearing."
lang: en
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: /en/dashboards/how-to-add-date-toggles/
video: "947dd51bXE4"
start: 106
end: 374
moments:
  - at: 106
    label: "Toggles for date periods"
  - at: 132
    label: "Create the query first"
  - at: 186
    label: "Hide the value nobody needs"
  - at: 213
    label: "Drop it on a toggle widget"
  - at: 237
    label: "Clone the query for years"
  - at: 320
    label: "Stop buttons from disappearing"
  - at: 345
    label: "Remove the space between cells"
questions:
  - q: "A toggle loses some of its buttons when you select something. How do you fix it?"
    a: "The query behind the toggle is being filtered by other widgets. Turn off applying filters from faceting on that query, and all buttons stay."
  - q: "Where should a value like \"last year same quarter\" be calculated?"
    a: "In the recipe, as a field in the dataset. Then a toggle can use it directly, and every dashboard shares the same definition."
snippets:
  - title: "The rows behind the quarter toggle"
    lang: saql
    code: |
      q = load "Opportunities";
      q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
      q = group q by 'Custom_Quarter';
      q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
  - title: "Trailhead: Add Selectors That Filter the Dashboard"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
The recipe already marked each row as current quarter, same quarter last year, or other. Now give users buttons for it.

1. Create a query named "Quarter selection" and group it by that field.
2. Filter the same field so that "other quarters" is left out. Nobody needs a button for it.
3. Drag a toggle widget onto the canvas and drop the query on it.
4. Clone the query for the year toggle. Change the name, the group and the filter. The filter still points to the quarter field, so remove it and add a new one.

Try it in preview. You will see a problem: choose a quarter and some year buttons vanish. The two toggles filter each other.

To stop this, open the query of each toggle and switch off applying filters from faceting. The toggle still filters the charts, but nothing filters the toggle.

One tip for the look: if users dislike the gaps between widgets, set the cell spacing of the layout to zero.
