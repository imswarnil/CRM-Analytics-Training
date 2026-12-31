---
title: غيّر AND إلى OR في تصفية SAQL
description: عوامل التصفية المضافة في المصمم يجب أن تصح كلها. بدّل إلى SAQL، وضع شرطين بين قوسين واكتب or بينهما، ثم ارجع إلى المخطط.
lang: ar
section: saql
number: 4
slug: how-to-filter-with-or
nav: التصفية بـ OR
icon: split
permalink: "/ar/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: تُدمج عوامل التصفية بـ and
- at: 694
  label: افتح وضع SAQL
- at: 733
  label: أضف الأقواس وor
- at: 761
  label: ارجع إلى المخطط
questions:
- q: ما رمز or في SAQL؟
  a: خطان رأسيان. يمكنك أيضًا كتابة الكلمة or. ولـ and استخدم علامتي & أو الكلمة and.
- q: لماذا تضع أقواسًا حول طرفي or؟
  a: دونها قد ينتمي شرط موصول بـ and إلى طرف واحد فقط. تضمن الأقواس أن تصفية التاريخ مثلًا تنطبق على الاثنين.
snippets:
- title: العملاء أو الأعمال الجديدة، هذا العام
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
في المصمم، تُدمج كل عوامل تصفية الاستعلام بـ "and". قد يطلب مستخدم شيئًا آخر: الحسابات التي هي عملاء، **أو** الصفقات التي هي أعمال جديدة.

هذا من أصغر تغييرات SAQL المفيدة:

1. ابنِ المخطط بكل عوامل تصفيته بالنقر.
2. بدّل إلى وضع SAQL.
3. اعثر على سطر التصفية. ضع الشرطين بين قوسين.
4. غيّر الكلمة بينهما إلى `or`، أو استخدم `||`.
5. شغّل الاستعلام وارجع إلى المخطط.

إذا كان للاستعلام عمودان بعوامل تصفيتهما، غيّر الاثنين. إن نسيت أحدهما، يعدّ العمودان أشياء مختلفة ولا يلاحظ أحد.

أبقِ تصفية التاريخ خارج الأقواس. يجب أن تصح في كل الحالات.

إذا كان الشرطان عن الحقل نفسه، فلا تحتاج إلى أي من هذا. التصفية العادية بعدة قيم تعني أصلًا "واحدة من هذه".
