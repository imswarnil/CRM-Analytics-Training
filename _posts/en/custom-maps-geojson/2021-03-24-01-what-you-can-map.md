---
title: "What a GeoJSON map can show in CRM Analytics"
nav: "What you can map"
description: "A GeoJSON file adds your own shapes to a CRM Analytics map chart: sales areas, floor plans, even stadium seats, and they filter other charts."
lang: en
section: custom-maps-geojson
number: 1
slug: what-you-can-map
icon: map
permalink: /en/custom-maps-geojson/what-you-can-map/
video: "vE_KkxSHG7I"
start: 14
end: 135
moments:
  - at: 14
    label: "A city with its buildings"
  - at: 39
    label: "Stadium sections you can click"
  - at: 69
    label: "Where GeoJSON files come from"
  - at: 97
    label: "Turn a picture into GeoJSON"
questions:
  - q: "What is a GeoJSON file, and why would a dashboard need one?"
    a: "It is a JSON text file that describes shapes by their coordinates. You need one when the built-in maps do not have your areas, such as sales territories, zip codes or the floors of a building."
  - q: "Can a custom map filter the other charts on a dashboard?"
    a: "Yes. It is a normal map chart, so a click on a shape can filter the charts that take part in faceting."
links:
  - title: "Salesforce Developers Blog: building custom maps"
    url: https://developer.salesforce.com/blogs/2016/08/art-possible-building-custom-maps-wave
  - title: "geojson.io: draw and check a GeoJSON file"
    url: https://geojson.io/
---
CRM Analytics has ready maps for countries and some regions. When your areas are not in that list, you can bring your own shapes in a GeoJSON file.

GeoJSON is a text format that describes shapes as lists of points. The shapes do not have to be land. The examples here are city buildings and the sections of a stadium. Anything you can draw as closed shapes can become a map.

A custom map behaves like any other chart. Click one section of the stadium and the charts next to it filter to that section.

Many files for countries, regions and zip codes are free on the web. For a private plan, such as an office floor, you trace the picture in a drawing tool and export it. That is a separate skill, and a day or two of practice is normal.

Before you spend that time, ask whether the place really helps the reader. If nobody asks "where", a bar chart is easier to read.
