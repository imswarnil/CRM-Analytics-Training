---
title: "Use Salesforce sharing rules on a dataset"
nav: "Sharing inheritance"
description: "Sharing inheritance applies the Salesforce sharing of an object to a dataset. Learn where to switch it on, its limits and why it needs a backup."
lang: en
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: /en/security/how-to-use-salesforce-sharing-rules/
video: "bMAmFPI1qLY"
start: 135
end: 279
moments:
  - at: 149
    label: "Switch it on in Setup"
  - at: 179
    label: "Set it on the dataset"
  - at: 209
    label: "Know the limits"
  - at: 236
    label: "Try it before a predicate"
  - at: 249
    label: "Use both together"
questions:
  - q: "Why does a dataset with sharing inheritance still need a security predicate?"
    a: "Sharing cannot be applied for users who have access to very many records. For them the predicate decides instead, and the default value \"false\" shows no rows."
  - q: "What must a dataset contain for sharing inheritance to work?"
    a: "The Id of the object whose sharing it follows, for example the opportunity Id if Opportunity is the sharing source."
links:
  - title: "Salesforce: Analytics security guide (PDF)"
    url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Your Salesforce admin has already decided who may see which opportunity. Sharing inheritance lets a dataset follow those rules, so you need not write them again.

You switch it on in two places:

1. In Setup, open **Analytics**, then **Settings**, and select **Inherit sharing from Salesforce**. In new orgs it is already on.
2. Edit the dataset and choose the **sharing source**, for example Opportunity. The Id of that object must be in the dataset.

If you use data sync, also turn on sharing for the object under **Connect**.

It does not fit every case. Only some objects are supported, and users who can see very many records are not covered. The video says about 3,000 rows, so check the current limit. Jobs also take a little longer.

For users who are not covered, the security predicate takes over. Its default with sharing is `false`, which means no rows. So managers may see an empty dashboard while their team sees data. Write a real predicate for them.
