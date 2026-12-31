---
title: 'تصفية SAQL: لا يحتوي'
description: في الفيديو لقائمة التصفية contains ولا عكس له. اضبط contains، وافتح SAQL وضع علامة تعجب قبل الشرط لعكسه.
lang: ar
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: لا يحتوي
icon: ban
permalink: "/ar/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: التصفية المفقودة
- at: 575
  label: ابدأ بـ contains
- at: 601
  label: اعكسها في SAQL
- at: 627
  label: عوامل تصفية null للمقاييس
questions:
- q: كيف تستبعد كل المراحل التي تحتوي "Closed" في SAQL؟
  a: 'ضع علامة تعجب قبل الشرط بين قوسين: !(''StageName'' matches "Closed").'
- q: هل العامل matches حساس للأحرف الكبيرة؟
  a: لا. يجد النص في أي مكان من القيمة، مهما كانت الأحرف. ولا يدعم أحرف البدل أو البحث عن حرف واحد.
snippets:
- title: كل شيء ما عدا المطابقات
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'دليل SAQL: عوامل المقارنة'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
تريد كل الصناعات ما عدا التي في اسمها "en". قائمة التصفية في الفيديو فيها equals وdoes not equal وcontains. وليس فيها "does not contain".

دع القائمة تقوم بمعظم العمل:

1. أضف تصفية على الصناعة بـ **contains** ونصك.
2. انظر إلى النتيجة أولًا. يجب أن ترى فقط ما تريد إزالته، وهنا Energy وEngineering.
3. بدّل إلى وضع SAQL. تستخدم التصفية الكلمة `matches`.
4. ضع الشرط بين قوسين وعلامة تعجب قبله.
5. شغّل الاستعلام وارجع إلى المخطط.

الخطوة 2 تستحق الوقت. النصوص القصيرة تطابق أكثر مما تتوقع. "en" جزء أيضًا من "Entertainment" و"Government". إذا عكست التصفية دون النظر، تزيل صفوفًا لن يفتقدها أحد إلا لاحقًا.

للأرقام لا تحتاج إلى SAQL. في قائمة التصفية "is null" و"is not null" أصلًا.
