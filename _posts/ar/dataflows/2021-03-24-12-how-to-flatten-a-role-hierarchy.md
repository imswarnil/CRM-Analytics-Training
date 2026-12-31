---
title: 'تسطيح تسلسل الأدوار (flatten): كيف يعمل'
description: تكتب عقدة flatten كل مدير فوق دور في حقل واحد. انظر كيف يصبح جدول الأب والابن مسارًا، ولماذا يحتاجه أمان الصفوف.
lang: ar
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: تسطيح تسلسل هرمي
icon: network
permalink: "/ar/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: متى تحتاج إلى flatten
- at: 976
  label: تسلسل صغير على الورق
- at: 1017
  label: التسلسل نفسه كجدول
- at: 1046
  label: ما يضيفه flatten
- at: 1121
  label: ادمج المسار مع مجموعتك
- at: 1169
  label: كيف يرى المديرون صفوف فريقهم
questions:
- q: ماذا يفعل تحويل flatten؟
  a: 'يقرأ جدول عقد وآباء ويعطي كل عقدة حقلين جديدين: قائمة متعددة القيم بكل من فوقها، والمسار نفسه كنص.'
- q: كيف تجعل المديرين يرون سجلات كل من تحتهم؟
  a: سطّح تسلسل الأدوار، وادمج الأدوار مع مالك كل سجل، واكتب شرط أمان يتحقق من وجود دور المستخدم في تلك القائمة.
- q: أي تسلسلات غير الأدوار يمكنك تسطيحها؟
  a: أي تسلسل له حقل أب، مثل الحسابات الأب أو عائلات المنتجات أو المناطق (territories).
snippets:
- title: سطّح أدوار المستخدمين
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
في Salesforce، لا يعرف كل دور إلا أباه المباشر. يقول جدول إن Z يرفع تقاريره إلى V وV إلى M، لكن لا صف يقول إن Z أيضًا تحت M.

يتسلق flatten ذلك السلم ويكتب المسار كله في صف واحد. لـ Z النتيجة "V, M". وللدور في القمة لا أحد فوقه.

يصبح مفيدًا عندما تدمجه مع بياناتك:

1. اقرأ أدوار المستخدمين وسطّحها.
2. ادمج النتيجة مع المستخدمين حسب الدور.
3. ادمج المستخدمين مع الفرص حسب المالك.

صارت كل فرصة تحمل قائمة الأدوار فوق مالكها. قد لا يملك M أي صفقة، لكن دور M موجود على كل صف للفريق، فيمكن لقاعدة أمان أن تجعل M يراها.

إعداد واحد يسبب الارتباك. افتراضيًا تحوي القائمة الأدوار التي فوق فقط، لا الدور نفسه. فعّل **Include self ID** إذا احتجت كليهما، أو أضف مالك السجل إلى قاعدة الأمان.
