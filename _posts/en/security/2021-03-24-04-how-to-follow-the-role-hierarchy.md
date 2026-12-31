---
title: "Security predicate with the role hierarchy"
nav: "Role hierarchy"
description: "Let managers see the records of everyone below them. The flatten step lists all roles above each owner, and the predicate looks for yours."
lang: en
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: /en/security/how-to-follow-the-role-hierarchy/
video: "bMAmFPI1qLY"
start: 395
end: 477
moments:
  - at: 395
    label: "Your role is in the path"
  - at: 424
    label: "What a salesperson sees"
  - at: 436
    label: "What a manager sees"
  - at: 462
    label: "What the top role sees"
questions:
  - q: "How do you let a manager see the whole team’s opportunities in a dataset?"
    a: "Flatten the UserRole object so each owner has a list of all roles above them, add it to the dataset, and compare that list with $User.UserRoleId in the predicate."
  - q: "In a dataflow, what do you use flatten for?"
    a: "For hierarchies, such as roles. It walks up the levels and stores all the parents of each record, as a multi-value field for filters and as a path you can read."
snippets:
  - title: "Own records, or records of roles below you"
    lang: text
    code: |
      'Owner.Role.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id"
  - title: "Flatten the role hierarchy in a dataflow"
    lang: json
    code: |
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
links:
  - title: "Salesforce: Analytics security guide (PDF)"
    url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
A manager should see their own records and those of everyone below them. A test on the owner alone cannot do that, because the row knows its owner and not the owner's manager.

So the dataset needs one more field: a list of all roles above the owner. The **flatten** step makes it from the Salesforce role hierarchy, and the job adds it to every row through the owner.

The predicate then has two conditions with "or" between them:

- the row belongs to me, or
- my role is in the list of roles above the owner.

Take a small team in which Zoe reports to Victor and Victor to Maria. Zoe sees only her own deals. Victor sees his and Zoe's. Maria owns nothing and still sees all of them, because her role is above every owner.

Keep the first condition. Without it a salesperson may not see their own deals.
