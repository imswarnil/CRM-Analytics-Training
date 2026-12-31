---
title: Datasets, recipes, dataflows and data sync
description: Data sync copies the data in, recipes and dataflows reshape it, and datasets store it for fast queries. Learn why new work should start with recipes.
lang: en
section: basics
number: 4
slug: datasets-recipes-and-dataflows-explained
nav: Datasets and recipes
icon: database
permalink: "/en/basics/datasets-recipes-and-dataflows-explained/"
video: aPwndqsmaGk
start: 662.1
end: 793.0
moments:
- at: 662
  label: 'The data layer: store and prepare'
- at: 687
  label: Data sync brings the data in
- at: 726
  label: Dataflows and recipes prepare it
- at: 769
  label: Datasets store it
questions:
- q: What is the difference between a dataflow and a recipe?
  a: Both prepare data and create datasets. Dataflows are the older tool. Recipes are visual and show a preview of the data at each step, so use them for new work.
- q: What is data sync and why use it?
  a: Data sync copies Salesforce objects and outside data into CRM Analytics before recipes run. Several recipes can share the same copy, and incremental sync brings in only what changed.
links:
- title: 'Trailhead: Data integration for CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_beginning_the_data_journey
---
The product has three layers: data, design and intelligence. This part covers the data layer, in the order the data moves.

1. **Data sync** copies objects and outside tables into a staging area. For Salesforce objects you can add filters, and you can use incremental sync so that only changes are loaded.
2. **Dataflows and recipes** join the synced tables, calculate new fields and write the result.
3. **Datasets** hold that result in a form built for fast queries over many rows. Every chart you make reads from one.
4. **The monitor** shows whether each of these jobs ran or failed.

Dataflows came first. The editor is hard for beginners. Recipes do similar work with a visual canvas, and Salesforce has moved its effort there. Learn recipes first, and learn to read a dataflow because older orgs still run them.

One point confuses many people: synced data is not a dataset. You cannot build a chart on it until a recipe or dataflow has turned it into one.
