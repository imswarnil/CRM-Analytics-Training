---
title: "Install the Sales Analytics app from a template"
nav: "Install Sales Analytics"
description: "Create the Sales Analytics app in a practice org: open the templates, pass the check, choose Basic or Custom, and wait for the data to load."
lang: en
section: apps
number: 2
slug: how-to-install-sales-analytics
icon: download
permalink: /en/apps/how-to-install-sales-analytics/
video: "VpHRUao0AF0"
start: 171
end: 312
moments:
  - at: 171
    label: "Create an app from a template"
  - at: 212
    label: "Read the overview"
  - at: 236
    label: "A dashboard worth copying"
  - at: 250
    label: "The org check"
  - at: 262
    label: "Basic or Custom"
  - at: 286
    label: "Name it and wait"
questions:
  - q: "What is the difference between Basic and Custom when you create the Sales app?"
    a: "Basic uses standard settings and asks nothing more. Custom opens a wizard where you choose the objects, fields and options that match your org."
  - q: "An app from a template fails during creation. What do you check?"
    a: "Read the message in the creation log or email. A common cause is that the Integration User cannot read a field the template needs, or that the org lacks the required data."
links:
  - title: "Trailhead: Create CRM Analytics Apps"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
You need the Sales app for some later exercises, so install it in your practice org.

1. In Analytics Studio, choose **Create**, then **App**.
2. This time pick a template instead of a blank app: **Sales Analytics**.
3. Read the overview. It lists the objects it uses and shows the dashboards you will get.
4. Let it check your org. A free developer org has standard fields and normally passes.
5. Choose **Basic** for practice. **Custom** asks which objects and fields you use, and is the better choice in a real org.
6. Name the app and create it.

Creation runs in the background. It builds many datasets and dashboards.

While you wait, look at the preview of the main dashboard: key numbers with small charts on top, links to detail pages below. It reads like a web page, and it is a layout you can borrow.

In a company org, do this in a sandbox first. The new data counts towards your limits.
