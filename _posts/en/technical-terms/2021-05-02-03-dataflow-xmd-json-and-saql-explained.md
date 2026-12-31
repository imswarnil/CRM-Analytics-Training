---
title: "Dataflow, XMD, dashboard JSON and SAQL explained"
nav: "Four terms to know"
description: "Four technical words in plain English: dataflows and recipes prepare data, XMD sets how fields look, JSON describes a dashboard, SAQL is the query."
lang: en
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: /en/technical-terms/dataflow-xmd-json-and-saql-explained/
video: "gIba679YfL0"
start: 219
end: 319
moments:
  - at: 225
    label: "Every chart is a set of instructions"
  - at: 251
    label: "Dataflows and recipes"
  - at: 266
    label: "XMD: labels, formats and colors"
  - at: 292
    label: "Dashboard JSON"
  - at: 306
    label: "SAQL"
questions:
  - q: "What is XMD in CRM Analytics?"
    a: "Extended metadata: a JSON file attached to a dataset that holds field labels, number formats, colors and actions. It changes how data looks, not the data."
  - q: "What is SAQL, and do you have to know it?"
    a: "It is the query language behind lenses and dashboards. The builder writes it for you, so you need it only for queries the builder cannot make."
snippets:
  - title: "A small SAQL query: amount by stage"
    lang: saql
    code: |
      q = load "opportunities";
      q = group q by 'StageName';
      q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
      q = order q by 'sum_Amount' desc;
      q = limit q 100;
links:
  - title: "Salesforce Developers: dashboard JSON overview"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
  - title: "Salesforce Developers: structure of the XMD file"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
A chart is the result of instructions: which data, which filter, which group, which measure, which chart type, which colors. The technical words are names for the places where those instructions live.

- **Dataflows and recipes** move data from the source into a dataset and change it on the way.
- **XMD** (extended metadata) belongs to a dataset. It stores labels, number formats, colors and actions. Think of it as the paint: it changes the look, never the values.
- **Dashboard JSON** is the dashboard written as text. It lists every query and every widget, and says how they affect each other.
- **SAQL** is the query language. Click together a chart and CRM Analytics writes SAQL for you. You write it yourself only when the clicks are not enough.

The first two sit in the data layer, the last two on the dashboard.

At the start it is enough to know which one a colleague is talking about.
