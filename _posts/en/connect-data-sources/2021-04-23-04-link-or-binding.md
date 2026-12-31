---
title: "Link to a dashboard or use a binding?"
description: "Connect Data Sources fails when a field exists in only one dataset. Link to a second dashboard for the detail, or write a binding if you must stay."
lang: en
section: connect-data-sources
number: 4
slug: link-or-binding
nav: "Link or binding"
icon: git-branch
permalink: /en/connect-data-sources/link-or-binding/
video: "ohWr_sTvH3c"
start: 512
end: 672
moments:
  - at: 512
    label: "When connections are not enough"
  - at: 528
    label: "Ask what the dashboard is about"
  - at: 541
    label: "Add a link to a products dashboard"
  - at: 576
    label: "The field must be in both datasets"
  - at: 603
    label: "Bindings are the advanced way"
  - at: 642
    label: "Which dashboard answers the question"
questions:
  - q: "When do you use a binding instead of Connect Data Sources?"
    a: "When the interaction is more than matching the same field in two datasets. Examples are changing a grouping or measure, or using the result of one query as a filter in another."
  - q: "Why can a click on product family not filter an opportunity chart through a connection?"
    a: "Product family belongs to the product lines, not to the opportunity. The opportunity dataset has no such field, so there is nothing to match."
  - q: "What is the cost of using many bindings?"
    a: "They live in the dashboard's code, so an admin cannot easily see or change them, and a renamed query can break them. Use a standard setting or a link when it does the job."
snippets:
  - title: "Filter one query by a selection in another"
    lang: saql
    code: |
      q = load "OpportunityProducts";
      q = filter q by {{column(Industry_1.selection, ["Industry"]).asEquality("Account.Industry")}};
      q = group q by 'Product_Family';
      q = foreach q generate 'Product_Family' as 'Product_Family', sum('TotalPrice') as 'Total';
      q = order q by 'Total' desc;
---
The connections so far go one way: pick an opportunity field and the products follow. Then a user wants the reverse, to click a product family and filter everything else. **Connect Data Sources** cannot do that, because the opportunity dataset has no product family. Products are a more detailed level than opportunities.

You have two choices.

**Link to another dashboard.** Add a link widget called Go to products, and point it to a dashboard built on the product dataset. That dataset also has the industry, the state and the names, so its charts all filter each other. An admin can maintain this without code.

**Write a binding.** A binding passes a selection or result from one query into another. It can do this job, but someone has to understand and maintain it.

Ask what the dashboard is about. If the question starts with a product, it belongs on the products dashboard. Choose the link first, and use a binding only when users really must stay on one page.
