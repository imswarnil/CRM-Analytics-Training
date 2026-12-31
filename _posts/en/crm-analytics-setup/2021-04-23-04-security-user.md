---
title: "Analytics Security User: what it does"
description: "The Security User powers recipe previews and reads user fields for security predicates, which decide the rows each person sees. Never delete it."
lang: en
section: crm-analytics-setup
number: 4
slug: security-user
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
---
