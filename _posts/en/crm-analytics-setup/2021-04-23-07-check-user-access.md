---
title: "Check a user’s CRM Analytics access"
description: "Open a user in Setup and check two lists, permission set license assignments and permission set assignments. A user needs both."
lang: en
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "Check user access"
icon: user-check
permalink: /en/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "Open the user in Setup"
  - at: 457
    label: "Check the license"
  - at: 487
    label: "Check the permission set"
questions:
  - q: "A user has the license but cannot see a dashboard. What do you check?"
    a: "First the permission set, then whether the app is shared with the user, then the security predicate on the dataset, which can hide every row."
  - q: "How would you give access to 200 users at once?"
    a: "Open the permission set, choose Manage Assignments and select many users together. For larger lists, load the assignments with Data Loader."
snippets:
  - title: "SOQL: which licenses does this user have?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: which permission sets does this user have?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
When somebody says that analytics does not work for them, start with their user record.

1. In Setup, open Users and click the person's name.
2. Find **Permission Set License Assignments**. CRM Analytics Plus should be there. The user in the video also has a Sales Analytics license, which covers one ready-made app and not the full product.
3. Find **Permission Set Assignments**. At least one set with analytics permissions should be listed.
4. Click a permission set, open System Permissions and scroll down to see which analytics permissions are ticked. The default admin set has most of them selected.

The most common finding is a license with no permission set. The license alone is not enough.

Look for the opposite problem too. The default admin set is easy to assign and gives very wide control. If a viewer has it, replace it with a smaller one. For many users, the queries in the Snippets tab are quicker than clicking.
