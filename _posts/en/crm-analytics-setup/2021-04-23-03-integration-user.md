---
title: "Analytics Integration User: what it does"
description: "CRM Analytics reads Salesforce data as the Integration User. Give it read access to custom objects and fields, and never delete it."
lang: en
section: crm-analytics-setup
number: 3
slug: integration-user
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
---
