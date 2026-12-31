---
title: "Read a multi-select picklist into a dataset"
nav: "Multi-select picklists"
description: "Mark a multi-select picklist as multi-value and set its separator, so CRM Analytics counts each choice and not the whole text as one value."
lang: en
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: /en/multi-value-fields/how-to-read-a-multi-select-picklist/
video: "pjW57Q8pi70"
start: 7
end: 103
moments:
  - at: 15
    label: "Where these fields come from"
  - at: 43
    label: "Edit the field in the dataflow"
  - at: 77
    label: "Set the separator"
questions:
  - q: "A chart by a multi-select picklist shows bars like \"Email;Phone\". How do you fix it?"
    a: "Tell CRM Analytics that the field is multi-value and give the separator, a semicolon for Salesforce picklists. Then each choice is a value of its own."
  - q: "Why can a chart grouped by a multi-value field add up to more than the total?"
    a: "A record with two choices is counted once under each choice. The bars are right one by one, but you cannot add them together."
snippets:
  - title: "A multi-value field in the digest node of a dataflow"
    lang: json
    code: |
      "Load_Accounts": {
        "action": "sfdcDigest",
        "parameters": {
          "object": "Account",
          "fields": [
            { "name": "Id" },
            { "name": "Name" },
            {
              "name": "Interests__c",
              "isMultiValue": true,
              "multiValueSeparator": ";"
            }
          ]
        }
      }
links:
  - title: "Salesforce Developers: multivalue fields in SAQL"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
Some fields hold more than one value in one record: a multi-select picklist, a list of team members, or a CSV column with names separated by commas.

Without help, CRM Analytics reads such a field as one long text. "Customer;Partner" becomes a value of its own, next to "Customer" and "Partner", and a filter on Customer misses that record.

The fix is made where the object is read, in the dataflow:

1. Open the digest node of the object.
2. Go to the selected fields and edit the one you want.
3. Mark it as multi-value.
4. Enter the separator. For Salesforce multi-select picklists it is a semicolon.

Now a record with two choices is found under both. If one record says "Customer" and another says "Customer;Client", a count for Customer gives two.

The simple dataset builder does not have this setting, so you need the dataflow editor. Check the separator with a real record, because a wrong one gives no error and the long texts just stay.
