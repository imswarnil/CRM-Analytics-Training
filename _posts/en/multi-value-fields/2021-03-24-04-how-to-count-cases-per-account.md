---
title: "Add the number of cases to each account"
nav: "Cases per account"
description: "Join cases to accounts with Look Up Multiple Values, register the dataset and check the result. Accounts go on the left, cases on the right."
lang: en
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: /en/multi-value-fields/how-to-count-cases-per-account/
video: "pjW57Q8pi70"
start: 464
end: 704
moments:
  - at: 470
    label: "Accounts left, cases right"
  - at: 505
    label: "Set the two keys"
  - at: 560
    label: "Choose Look Up Multiple Values"
  - at: 573
    label: "Register and run"
  - at: 633
    label: "Do not group by the collected text"
  - at: 675
    label: "Check the numbers"
questions:
  - q: "You used a single-value lookup from accounts to cases. What would the case count show?"
    a: "At most 1 for every account, because only one matching case is taken. The multi-value operation is what adds all of them."
  - q: "An account has no cases. What do you get after the lookup, and what do you do about it?"
    a: "The field is empty, not 0. Replace the empty value with 0 in a later step if you want to show or calculate with it."
snippets:
  - title: "The multi-value lookup as a dataflow node"
    lang: json
    code: |
      "Add_Cases_To_Accounts": {
        "action": "augment",
        "parameters": {
          "operation": "LookupMultiValue",
          "left": "Load_Accounts",
          "left_key": ["Id"],
          "relationship": "Cases",
          "right": "Add_Case_Count",
          "right_key": ["AccountId"],
          "right_select": ["CaseCount"]
        }
      }
---
Now the cases go up to their accounts.

1. Add an **augment** node.
2. **Left** is the accounts node, with `Id` as the key.
3. **Right** is the node that added the count flag, with `AccountId` as the key.
4. Name the relationship `Cases`.
5. Take only the count field from the right side.
6. Set the operation to **Look Up Multiple Values**.
7. Add a **register** node, name the dataset, then update and run the dataflow.

To check it, explore the new dataset, group by account name and show the sum of the case count. Compare two or three accounts with Salesforce.

Step 6 is what makes it work. With the default operation, Look Up Single Value, the job finishes without an error and each account shows one case at most.

In a recipe you do this with a Join node of the type Lookup and its option for multiple values. The rule about left and right stays: the object you want one row for goes first.
