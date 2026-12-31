---
title: "Encrypt CRM Analytics datasets with Shield"
nav: "Encrypt with Shield"
description: "Datasets can be encrypted at rest if your company has Salesforce Shield. They use their own key, and old keys stay to read older datasets."
lang: en
section: migration-encryption-sdk
number: 3
slug: shield-datasets
icon: lock
permalink: /en/migration-encryption-sdk/shield-datasets/
video: "-_XMAbPTbW4"
start: 208
end: 260
moments:
  - at: 212
    label: "You need Shield"
  - at: 231
    label: "A separate key for datasets"
  - at: 245
    label: "What happens when the key changes"
questions:
  - q: "Does Shield encryption control which rows a user sees?"
    a: "No. It protects stored data against someone who gets at the files. What users see is still decided by permissions, app sharing and the security predicate."
  - q: "What happens to older datasets when you create a new encryption key?"
    a: "The old key is archived, not deleted, so datasets encrypted with it can still be read. New data is encrypted with the new key."
links:
  - title: "Trailhead: Get started with Shield Platform Encryption"
    url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
Some companies, for example banks and hospitals, must encrypt stored data with a key they control. CRM Analytics supports this for datasets through **Shield Platform Encryption**, a paid Salesforce product.

With Shield you create a key for Analytics in Setup. It is separate from the key for your normal Salesforce fields, so switching on one does not switch on the other.

You can change the key later. Say ten datasets were written with the old key. It stays in the archive, so all ten can still be opened. Data written after the change uses the new one. Never destroy an old key while a dataset still needs it, because without the key that data cannot be read.

Do not mix up encryption and access. Encryption protects the files in storage. A user who may open a dataset sees normal, readable values. To hide rows from users you still need sharing or a security predicate.
