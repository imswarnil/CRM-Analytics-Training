---
title: 'حسابات دون فرص: طابقها في SAQL'
description: أي الحسابات بلا فرص؟ طابق الحسابات والفرص بـ cogroup يساري. تظهر الحسابات التي لا شريك لها بقيمة فارغة.
lang: ar
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: طابق وشاهد الفجوات
icon: unplug
permalink: "/ar/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: أسئلة عما هو مفقود
- at: 40
  label: وصفة أم استعلام؟
- at: 77
  label: جهّز الاستعلامين
- at: 134
  label: تحقق من أسماء المجموعة والحقل
- at: 221
  label: اكتب cogroup اليساري
- at: 262
  label: اقرأ القيم الفارغة
questions:
- q: متى يجب أن تعثر على الحسابات دون فرص في وصفة لا في SAQL؟
  a: عندما تكون المجموعات كبيرة جدًا أو تحتاج لوحات كثيرة إلى الجواب. تحسبه الوصفة مرة واحدة، واللوحة تصفّي على علامة فقط.
- q: لماذا يجب أن تكون الحسابات على الطرف الأيسر في هذا cogroup؟
  a: يبقي cogroup اليساري كل مجموعة من التيار الأول. والحسابات ما تريد إبقاءه، حتى حين لا يطابقها شيء.
snippets:
- title: كل حساب، مع مطابقه
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'دليل SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"أرني كل الحسابات دون فرص" طلب شائع وصعب، لأنك تطلب سجلات غير موجودة. لا يستطيع مخطط عادي على الفرص عرضها.

الفكرة مطابقة قائمتين والنظر إلى الفجوات:

1. ضع على اللوحة استعلامًا على الحسابات وآخر على الفرص، كلاهما حسب اسم الحساب.
2. في SAQL، حمّل المجموعتين.
3. استخدم `cogroup` مع `left`، ليبقى كل حساب، بمطابق أو دونه.
4. اعرض اسم الحساب من الطرفين، وعددًا.

للحسابات التي لها صفقات اسم في العمودين. وللبقية null في الثاني. تلك هي الحسابات التي تبحث عنها.

تحقق من الأسماء قبل تشغيله. يمكن أن توجد `opportunity` و`opportunities` معًا في بيئة واحدة، وقد يسمى حقل الحساب `Account.Name` أو `AccountId.Name`.

مع عشرات الملايين من الصفوف، افعل هذا في وصفة بدل كل تحميل للصفحة.
