---
title: أظهر الحقول المخفية بمخطط تدفق البيانات (schema)
description: حقلا Roles وRolePath من عقدة flatten مخفيان افتراضيًا. أضف قسم schema إلى JSON التدفق لإظهارهما، وانسخ الملف أولًا.
lang: ar
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: المخطط ونسخة JSON
icon: braces
permalink: "/ar/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: Flatten في تطبيق المبيعات
- at: 1238
  label: لماذا يُخفى Roles وRolePath
- at: 1276
  label: ماذا يفعل قسم schema
- at: 1303
  label: عاين JSON
- at: 1325
  label: نزّل نسخة احتياطية أولًا
questions:
- q: سطّحت تسلسل الأدوار لكنك لا تجد حقل Roles في عدسة. لماذا؟
  a: ينشئ flatten حقلي الناتج كحقول نظام، تخفيها الواجهة. اضبط isSystemField على false لهما في قسم schema وشغّل تدفق البيانات من جديد.
- q: ماذا تفعل قبل تغيير تدفق بيانات في الإنتاج؟
  a: نزّل ملف JSON الخاص به. إذا كسر التغيير شيئًا، ارفع ذلك الملف فتعود إلى النسخة العاملة.
snippets:
- title: اجعل حقول flatten ظاهرة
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
لتطبيق قالب المبيعات عقدة flatten عاملة، فافتح تدفق بياناته وابحث عن "Flatten".

بعد التشغيل قد تظن أنه فشل، لأن Roles وRolePath لا يظهران في عدسة. هما موجودان. يعلّمهما flatten كحقول نظام، والواجهة تخفي هذه. ولا يزال بإمكان قواعد الأمان استخدامهما.

لإظهارهما، أضف قسم `schema` إلى العقدة. يغيّر المخطط طريقة وصف الحقل، مثل تسميته أو إخفائه. لا يغيّر البيانات. الفكرة نفسها مثل ملف البيانات الوصفية الذي يمكنك رفعه مع CSV.

ستجد هذا الجزء في JSON، لا في نافذة العقدة العادية. تتيح الأزرار في الأعلى معاينة JSON وتنزيله ورفعه.

نزّله قبل كل تغيير، حتى الصغير. يستغرق بضع ثوانٍ، وهو أسرع طريق للعودة عندما يتوقف تدفق الإنتاج عن العمل.
