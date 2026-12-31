---
title: "Show hidden fields with a dataflow schema"
description: "Roles and RolePath from a flatten node are hidden by default. Add a schema section to the dataflow JSON to show them, and back up the file first."
lang: en
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: "Schema and JSON backup"
icon: braces
permalink: /en/dataflows/how-to-show-hidden-fields/
video: "RMf50gmKnng"
start: 1210
end: 1348
moments:
  - at: 1210
    label: "Flatten in the sales app"
  - at: 1238
    label: "Why Roles and RolePath are hidden"
  - at: 1276
    label: "What a schema section does"
  - at: 1303
    label: "Preview the JSON"
  - at: 1325
    label: "Download a backup first"
questions:
  - q: "You flattened the role hierarchy but cannot find the Roles field in a lens. Why?"
    a: "Flatten creates its two output fields as system fields, which the interface hides. Set isSystemField to false for them in a schema section and run the dataflow again."
  - q: "What do you do before you change a dataflow in production?"
    a: "Download its JSON file. If the change breaks something, upload that file and you are back to the working version."
snippets:
  - title: "Make the flatten fields visible"
    lang: json
    code: |
      {
        "Flatten_UserRole": {
          "schema": {
            "objects": [
              {
                "label": "UserRoles",
                "fields": [
                  { "name": "Roles", "label": "Roles", "isSystemField": false },
                  { "name": "RolePath", "label": "Role Path", "isSystemField": false }
                ]
              }
            ]
          },
          "action": "flatten",
          "parameters": {
            "source": "Extract_UserRole",
            "self_field": "Id",
            "parent_field": "ParentRoleId",
            "multi_field": "Roles",
            "path_field": "RolePath"
          }
        }
      }
---
The sales template app has a working flatten node, so open its dataflow and look for "Flatten".

After a run you may think it failed, because Roles and RolePath do not appear in a lens. They are there. Flatten marks them as system fields, and the interface hides those. Security rules can still use them.

To show them, add a `schema` section to the node. A schema changes how a field is described, such as its label or whether it is hidden. It does not change the data. It is the same idea as the metadata file you can upload with a CSV.

You will find this part in the JSON, not in the normal node window. The buttons at the top let you preview the JSON, download it and upload it.

Download it before every change, even a small one. It takes a few seconds, and it is the quickest way back when a production dataflow stops working.
