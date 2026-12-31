---
title: "Upload a GeoJSON map to a CRM Analytics chart"
nav: "Upload the GeoJSON file"
description: "Add a GeoJSON file as a custom map type in the chart formatting panel, frame the area you need, and fix a missing plus sign or empty shapes."
lang: en
section: custom-maps-geojson
number: 3
slug: upload-geojson
icon: upload
permalink: /en/custom-maps-geojson/upload-geojson/
video: "vE_KkxSHG7I"
start: 265
end: 528
moments:
  - at: 283
    label: "Group wages by zip code"
  - at: 298
    label: "Open the map formatting"
  - at: 326
    label: "No plus sign: check permissions"
  - at: 353
    label: "The id must match your data"
  - at: 404
    label: "Zoom to the area you need"
  - at: 459
    label: "The steps again"
questions:
  - q: "A custom map draws its shapes, but no values appear on them. What do you check?"
    a: "Check that each feature in the GeoJSON has an id next to its \"type\", not only inside \"properties\", and that the id has the same value as the field you group by."
  - q: "A user cannot see the button that adds a custom map. Why?"
    a: "The permission for custom maps is missing from their permission set. Compare it with the permission set of a user who can see the button."
snippets:
  - title: "A shape CRM Analytics can match: id at the top level"
    lang: json
    code: |
      {
        "type": "FeatureCollection",
        "features": [
          {
            "type": "Feature",
            "id": "90012",
            "properties": { "name": "90012" },
            "geometry": {
              "type": "Polygon",
              "coordinates": [[
                [-118.25, 34.05],
                [-118.23, 34.05],
                [-118.23, 34.07],
                [-118.25, 34.07],
                [-118.25, 34.05]
              ]]
            }
          }
        ]
      }
---
You can do this in a lens or directly on a dashboard. The steps are the same.

1. Explore the dataset. Take the sum of wages and group by zip code.
2. Change the chart type to a map.
3. Open the formatting panel and go to the **Map** section.
4. Press the plus sign next to the map type, then choose the GeoJSON file.
5. Give the map a name and a label.
6. Zoom to the part you want to show, then press **Done**.
7. Save the lens or clip it to a dashboard.

If there is no plus sign, your permission set does not include custom maps.

The most common fault is an empty map: the shapes appear without any color. CRM Analytics compares the group value with the `id` of each shape. That `id` must stand at the top level of the feature. Many files from the web keep it inside `properties`, and then nothing matches, so move it up before you upload.
