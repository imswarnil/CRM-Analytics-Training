---
title: "Create a limited analytics permission set"
description: "Build a permission set that lets people use, create and download dashboards without touching dataflows or connections, then assign it to users."
lang: en
section: setup
number: 8
slug: how-to-create-a-limited-permission-set
nav: "Limited permission set"
icon: user-plus
permalink: /en/setup/how-to-create-a-limited-permission-set/
video: "0UrasqsdHXU"
start: 518
end: 639
moments:
  - at: 518
    label: "Create a new permission set"
  - at: 551
    label: "Choose the system permissions"
  - at: 596
    label: "Assign it to users"
questions:
  - q: "Which permissions does a dashboard builder need?"
    a: "Use Analytics, create and edit dashboards, and create apps. Add permission to edit recipes and dataflows only if they also prepare data."
  - q: "Why create your own permission set instead of using the standard one?"
    a: "The standard sets may give too much or too little. Your own set gives only what a role needs and is easy to review."
---
Salesforce gives you a default admin set and a default user set. One is often too much and the other too little, so you build your own in between.

1. In Setup, search for Permission Sets and choose New.
2. Give it a name that says what it allows, such as "Limited CRM Analytics access".
3. Open **System Permissions** and choose Edit.
4. Tick what the role needs. In the example that is using analytics, creating apps, creating dashboards and downloading.
5. Leave out what it does not need, here editing dataflows and adding connections.
6. Save, then assign the set to your users.

Those users still need the permission set license. If they already exist in Salesforce, the license and this set are all you add in Setup.

Test the set before you give it out. Log in as a test user and try both lists: what should work and what should be blocked. An admin who tests with their own account sees everything working and learns nothing.
