---
title: "Analytics Security User: what it does"
description: "The Security User powers recipe previews and reads user fields for security predicates, which decide the rows each person sees. Never delete it."
lang: en
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Security User"
icon: lock
permalink: /en/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "Recipe previews"
  - at: 265
    label: "Row-level security predicates"
  - at: 294
    label: "Access to custom user fields"
questions:
  - q: "What is a security predicate?"
    a: "A filter on a dataset that decides which rows each user sees. For example, 'OwnerId' == \"$User.Id\" shows people only the records they own."
  - q: "What is the difference between the Integration User and the Security User?"
    a: "The Integration User reads Salesforce data into CRM Analytics. The Security User reads fields of the User object for security predicates."
snippets:
  - title: "Security predicate: show only my own records"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "Security predicate: my records, or records in my region"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: Data security in CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
The Analytics Security User is the second special user that Salesforce creates. The video gives it two jobs.

The first is the recipe preview. While you build a recipe you see sample rows at each step, and Ziad explains that this user reads them.

The second job matters more: row-level security. A **security predicate** is a filter on a dataset. It compares a column in the data with a field of the person who is looking. That is how two people open the same dashboard and one sees 1,000 rows while the other sees 2,000.

To make the comparison, CRM Analytics reads the User object through the Security User. Standard user fields work at once. If your predicate uses a custom field, such as a region on the user, give the Security User read access to that field first.

Never delete this user. The Snippets tab has two predicates to start from. The left side is a dataset column, the right side is a user field.
