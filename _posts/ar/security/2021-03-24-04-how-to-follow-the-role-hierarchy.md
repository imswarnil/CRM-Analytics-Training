---
title: شرط الأمان مع التسلسل الهرمي للأدوار
nav: تسلسل الأدوار
description: اجعل المديرين يرون سجلات كل من تحتهم. تسرد خطوة flatten كل الأدوار فوق كل مالك، ويبحث الشرط عن دورك.
lang: ar
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/ar/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: دورك في المسار
- at: 424
  label: ما يراه مندوب المبيعات
- at: 436
  label: ما يراه المدير
- at: 462
  label: ما يراه الدور الأعلى
questions:
- q: كيف تجعل مديرًا يرى فرص الفريق كله في مجموعة بيانات؟
  a: سطّح (flatten) كائن UserRole ليكون لكل مالك قائمة بكل الأدوار فوقه، وأضفها إلى مجموعة البيانات، وقارن تلك القائمة بـ $User.UserRoleId في الشرط.
- q: لماذا تستخدم flatten في تدفق البيانات؟
  a: للتسلسلات الهرمية، مثل الأدوار. تصعد عبر المستويات وتخزّن كل آباء كل سجل، كحقل متعدد القيم للتصفية وكمسار يمكنك قراءته.
snippets:
- title: سجلاتك، أو سجلات الأدوار تحتك
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: تسطيح تسلسل الأدوار في تدفق بيانات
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
- title: 'Salesforce: دليل أمان Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
يجب أن يرى المدير سجلاته وسجلات كل من تحته. اختبار المالك وحده لا يستطيع ذلك، لأن الصف يعرف مالكه لا مدير المالك.

لذا تحتاج مجموعة البيانات إلى حقل آخر: قائمة بكل الأدوار فوق المالك. تصنعها خطوة **flatten** من تسلسل الأدوار في Salesforce، وتضيفها المهمة إلى كل صف عبر المالك.

عندها يكون للشرط جزآن بينهما "أو":

- الصف يخصني، أو
- دوري في قائمة الأدوار فوق المالك.

خذ فريقًا صغيرًا ترفع فيه Zoe تقاريرها إلى Victor وVictor إلى Maria. ترى Zoe صفقاتها فقط. ويرى Victor صفقاته وصفقات Zoe. وMaria لا تملك شيئًا لكنها ترى كلها، لأن دورها فوق كل مالك.

أبقِ الشرط الأول. دونه قد لا يرى مندوب المبيعات صفقاته.
