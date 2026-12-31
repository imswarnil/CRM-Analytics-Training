---
title: "How many base datasets do you need?"
nav: "Plan base datasets"
description: "Build one base dataset for each subject, such as opportunities, cases or accounts. See why a single dataset for everything leaves records out."
lang: en
section: datasets
number: 12
slug: how-many-datasets-do-you-need
icon: layers
permalink: /en/datasets/how-many-datasets-do-you-need/
video: "y75FIZalPHU"
start: 658
end: 868
moments:
  - at: 658
    label: "One dataset for each subject"
  - at: 697
    label: "Let the builder show the levels"
  - at: 740
    label: "Example with four objects"
  - at: 791
    label: "Accounts without opportunities"
  - at: 833
    label: "Add cases as a fifth subject"
questions:
  - q: "Why keep an account dataset if the opportunity dataset already has account fields?"
    a: "The opportunity dataset only knows accounts that have an opportunity. To count all accounts or find ones without deals, you need one row per account."
  - q: "Your org has products, opportunities, accounts, users and cases. How many base datasets would you plan?"
    a: "Up to five, one for each subject people ask about. Each brings in fields from its parents. Build only the ones that answer a real question."
---
Do not try to fit the whole org into one dataset. Make a base dataset for each subject, and give each one the parent fields it can reach.

With products, opportunities, accounts and users, that could mean:

- **Products**, with opportunity, account and user fields
- **Opportunities**, with account and user fields
- **Accounts**, alone or with their owner
- **Users**

Cases would be a fifth, with account and owner fields.

Why keep accounts apart when the opportunity dataset has them? Because that dataset contains only accounts with at least one opportunity. The day someone asks for all customers, including those who never bought, it cannot answer.

If you do not know the data model, use the dataset builder as a map. The relationships it offers are the parents. If the object you want is not offered, you started too high.

At this stage, do not worry about combining subjects. Decide later whether that belongs in a recipe or on the dashboard.
