---
title: "The four layers of dataset security"
nav: "Four layers of access"
description: "Login, license and permissions, app sharing, then rows. Check these four layers in order when a user sees too much or nothing at all."
lang: en
section: security
number: 1
slug: the-four-layers-explained
icon: layers-2
permalink: /en/security/the-four-layers-explained/
video: "bMAmFPI1qLY"
start: 8
end: 135
moments:
  - at: 15
    label: "Login: who are you?"
  - at: 28
    label: "License and permissions"
  - at: 68
    label: "Access to an app"
  - at: 81
    label: "Access to rows"
  - at: 107
    label: "What about single fields?"
questions:
  - q: "Two users open the same dashboard and see different totals. Is that a fault?"
    a: "Usually not. Row-level security on the dataset gives each user only the rows they may see, so the totals differ."
  - q: "How do you hide one sensitive field from some CRM Analytics users?"
    a: "Datasets have no field-level security. Leave the field out of the shared dataset and make a second dataset with it in an app that only the right people can open."
links:
  - title: "Trailhead: Control access and secure your data"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
  - title: "Salesforce: Analytics security guide (PDF)"
    url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Access in CRM Analytics is decided in four layers, from the outside in.

1. **Login.** You are a Salesforce user and can sign in.
2. **License and permissions.** A permission set license and a permission set decide what you may do, such as view, explore or build.
3. **App.** Dashboards, lenses and datasets live in apps. If an app is not shared with you, you do not even know it exists.
4. **Rows.** Two people open the same dashboard. One sees 10,000 rows, the other 5,000. The security of the dataset decides this.

When someone reports a problem, go through the layers in this order. "I cannot find the dashboard" is layer three. "The dashboard is empty" is usually layer four.

Salesforce field-level security does not carry over to a dataset. If the Integration User can read a salary field and you add it to a dataset, everyone with access to that dataset can see it. Leave such fields out, or keep them in a separate dataset.
