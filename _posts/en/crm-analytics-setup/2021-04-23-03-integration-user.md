---
title: "Analytics Integration User: what it does"
description: "CRM Analytics reads Salesforce data as the Integration User. Give it read access to custom objects and fields, and never delete it."
lang: en
section: crm-analytics-setup
number: 3
slug: integration-user
nav: "Integration User"
icon: plug
permalink: /en/crm-analytics-setup/integration-user/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "Who reads your Salesforce data"
  - at: 160
    label: "Give access to custom fields"
  - at: 190
    label: "Its language sets your data values"
questions:
  - q: "Data sync fails because it cannot read a field. What is the likely cause?"
    a: "The Integration User has no read access to that field. Give it field-level access, then run data sync again."
  - q: "The Integration User can read many records. How do you keep data private?"
    a: "Its access decides only what comes in. Use app sharing and row-level security on the dataset to limit what each person sees."
links:
  - title: "Trailhead: Data security in CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
When CRM Analytics copies data from Salesforce, it needs a user to read it. That is the Analytics Integration User. Salesforce creates it for you. Do not delete it, or data loads will stop working.

By default it can read most standard objects and fields. It does not automatically see your custom ones. When you add a custom object or field:

1. Give the Integration User read access to the object.
2. Give it read access to each field, through field-level security.
3. Run the sync again and check for warnings.

This is the first thing to check when a sync complains about a field that you can see perfectly well yourself. Your own access does not count here.

The user has a second effect that surprises people. Its language decides the language of the **values** that are loaded, such as opportunity stages. If stages arrive in English but should be in Spanish, look at this user's language and locale. Dashboard titles and headers do not come from it.
