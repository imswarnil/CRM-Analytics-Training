---
title: "ما هو Analytics Security User؟"
description: "يشغّل Security User معاينات الوصفات ويقرأ حقول المستخدم لشروط الأمان التي تحدد الصفوف التي يراها كل شخص. لا تحذفه أبدًا."
lang: ar
section: crm-analytics-setup
number: 4
slug: security-user
nav: "شرح Security User"
icon: lock
permalink: /ar/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "معاينات الوصفات"
  - at: 265
    label: "شروط الأمان على مستوى الصف"
  - at: 294
    label: "الوصول إلى حقول المستخدم المخصصة"
questions:
  - q: "ما هو شرط الأمان (security predicate)؟"
    a: "عامل تصفية على مجموعة البيانات يحدد الصفوف التي يراها كل مستخدم. مثلًا، 'OwnerId' == \"$User.Id\" يعرض للأشخاص السجلات التي يملكونها فقط."
  - q: "ما الفرق بين Integration User وSecurity User؟"
    a: "يقرأ Integration User بيانات Salesforce ويدخلها إلى CRM Analytics. أما Security User فيقرأ حقول كائن User من أجل شروط الأمان."
snippets:
  - title: "شرط أمان: عرض سجلاتي فقط"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "شرط أمان: سجلاتي أو سجلات منطقتي"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: أمان البيانات في CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Analytics Security User هو المستخدم الخاص الثاني الذي تنشئه Salesforce. يذكر الفيديو له مهمتين.

الأولى هي معاينة الوصفة. أثناء بناء الوصفة ترى صفوفًا نموذجية في كل خطوة، ويشرح Ziad أن هذا المستخدم هو من يقرؤها.

المهمة الثانية أهم: الأمان على مستوى الصف. **شرط الأمان** (security predicate) عامل تصفية على مجموعة بيانات، يقارن عمودًا في البيانات بحقل لدى الشخص الذي يشاهدها. وهكذا يفتح شخصان لوحة المعلومات نفسها فيرى أحدهما 1,000 صف ويرى الآخر 2,000.

لإجراء المقارنة، يقرأ CRM Analytics كائن User عبر Security User. تعمل حقول المستخدم القياسية فورًا. وإذا استخدم الشرط حقلًا مخصصًا، مثل منطقة المستخدم، فامنح Security User حق قراءة هذا الحقل أولًا.

لا تحذف هذا المستخدم أبدًا. ستجد في تبويب «مقتطفات الكود» شرطين تبدأ بهما. الجانب الأيسر عمود في مجموعة البيانات، والجانب الأيمن حقل للمستخدم.
