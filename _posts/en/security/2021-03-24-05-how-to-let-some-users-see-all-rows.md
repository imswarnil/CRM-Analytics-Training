---
title: "Let some users see all rows of a dataset"
nav: "Users who see everything"
description: "Give ten people full access without changing roles: one field on the user, one constant field in the dataset and one more line in the predicate."
lang: en
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: /en/security/how-to-let-some-users-see-all-rows/
video: "bMAmFPI1qLY"
start: 477
end: 604
moments:
  - at: 477
    label: "Who needs to see everything"
  - at: 501
    label: "Add a field to the User object"
  - at: 537
    label: "Set it for ten people"
  - at: 549
    label: "Add the same value to every row"
questions:
  - q: "An analyst low in the role hierarchy must see every row. How do you do it without a new role?"
    a: "Add a field on User that marks such people, a constant field with the same value on every row, and an \"or\" in the predicate that compares the two."
  - q: "A predicate uses a custom field on User and queries now fail. What do you check?"
    a: "The Analytics Cloud Security User needs read access to that field, because CRM Analytics reads it with that user."
snippets:
  - title: "Owner, role hierarchy or full access"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Owner.Role.Roles' == "$User.UserRoleId" || 'SeeAll' == "$User.See_All_Data__c"
---
In most companies a few people must see everything although they are not at the top: an operations analyst, a finance partner, an admin. Do not move them in the role hierarchy for that. Use a flag.

1. Add a field to the **User** object, for example `See_All_Data__c`.
2. Set it to `Yes` for the ten people and leave it empty for the rest.
3. In the recipe or dataflow, add a field `SeeAll` with the value `Yes` to **every** row.
4. Add a third condition to the predicate: the row's `SeeAll` equals the user's `See_All_Data__c`.

Every row says Yes. For the ten people the condition is true on each row, so they see all of them. For everybody else it is false, and the owner and role conditions decide as before.

Give the Security User read access to the new field, or the predicate cannot read it.

After you change the flag, the person has to log out and in again. The value is read once per session.
