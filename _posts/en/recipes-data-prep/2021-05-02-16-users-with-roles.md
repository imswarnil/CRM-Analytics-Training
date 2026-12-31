---
title: "Add flattened roles to users for row security"
nav: "Users with roles"
description: "Join the flattened roles to the User object once and save it. Reuse that dataset wherever a record has an owner and needs row-level security."
lang: en
section: recipes-data-prep
number: 16
slug: users-with-roles
icon: user-check
permalink: /en/recipes-data-prep/users-with-roles/
video: "r3jIhCy0wcw"
start: 283
end: 443
moments:
  - at: 283
    label: "Bring in the User object"
  - at: 305
    label: "One user, one role"
  - at: 333
    label: "Match role ID to role ID"
  - at: 358
    label: "Check the result"
  - at: 383
    label: "Build it once for every dataset"
questions:
  - q: "Which fields connect a user to the flattened roles?"
    a: "UserRoleId on User and Id on User Role. Each user has at most one role, so the lookup finds one row or none."
  - q: "After you add flattened roles, some users have an empty list. Is that a fault?"
    a: "Usually not. They may have no role, or a role at the top with nobody above it. Decide who should see the records they own."
---
A list of roles has to reach the records, and the way goes through the owner.

1. In the recipe with the flattened roles, add the **User** object as an input.
2. Join them with users on the left. Match the user's role ID with the ID of the role.
3. Use a normal lookup. A user has one role, so you need no multi-value option.
4. Give the new fields a prefix such as "Roles".
5. Write the result to a dataset called "Users with Roles".

From now on, look up the owner of any record in this dataset and not in the plain User object. Opportunities, cases and tasks all get the role list the same way.

Do this before you build other datasets. Adding it later means editing every recipe.

Schedule it before the recipes that read it. When somebody changes roles, access follows only after both have run.

The join adds the field only. The security predicate on the final dataset is what limits the rows.
