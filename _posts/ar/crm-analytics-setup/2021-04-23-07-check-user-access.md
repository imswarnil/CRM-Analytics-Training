---
title: "تحقق من وصول المستخدم إلى CRM Analytics"
description: "افتح المستخدم في Setup وراجع قائمتين: تعيينات تراخيص مجموعات الأذونات وتعيينات مجموعات الأذونات. يحتاج المستخدم إلى كلتيهما."
lang: ar
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "تحقق من وصول المستخدم"
icon: user-check
permalink: /ar/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "افتح المستخدم في Setup"
  - at: 457
    label: "تحقق من الترخيص"
  - at: 487
    label: "تحقق من مجموعة الأذونات"
questions:
  - q: "لدى المستخدم الترخيص لكنه لا يرى لوحة معلومات. ماذا تراجع؟"
    a: "أولًا مجموعة الأذونات، ثم هل التطبيق مشترك مع المستخدم، ثم شرط الأمان في مجموعة البيانات، فقد يخفي كل الصفوف."
  - q: "كيف تمنح الوصول إلى 200 مستخدم دفعة واحدة؟"
    a: "افتح مجموعة الأذونات، واختر Manage Assignments، وحدد عدة مستخدمين معًا. وللقوائم الأكبر، حمّل التعيينات باستخدام Data Loader."
snippets:
  - title: "SOQL: ما التراخيص التي لدى هذا المستخدم؟"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: ما مجموعات الأذونات التي لدى هذا المستخدم؟"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
عندما يقول أحدهم إن التحليلات لا تعمل لديه، ابدأ بسجل المستخدم الخاص به.

1. في Setup افتح Users واضغط اسم الشخص.
2. ابحث عن **Permission Set License Assignments**. يجب أن تجد CRM Analytics Plus هناك. لدى المستخدم في الفيديو أيضًا ترخيص Sales Analytics، وهو يغطي تطبيقًا جاهزًا واحدًا لا المنتج كله.
3. ابحث عن **Permission Set Assignments**. يجب أن تظهر مجموعة واحدة على الأقل تتضمن أذونات التحليلات.
4. اضغط مجموعة أذونات، وافتح System Permissions، ومرّر إلى الأسفل لترى أذونات التحليلات المحددة. في مجموعة المسؤول الافتراضية معظمها محدد.

أكثر ما ستجده هو ترخيص دون مجموعة أذونات. والترخيص وحده لا يكفي.

وابحث عن المشكلة المعاكسة أيضًا. مجموعة المسؤول الافتراضية سهلة التعيين وتمنح تحكمًا واسعًا جدًا. إذا كانت لدى مشاهد، فاستبدل بها مجموعة أصغر. ومع عدد كبير من المستخدمين، تكون الاستعلامات في تبويب «مقتطفات الكود» أسرع من النقر.
