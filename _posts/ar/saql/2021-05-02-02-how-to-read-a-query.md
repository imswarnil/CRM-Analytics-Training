---
title: 'بنية استعلام SAQL: load وgroup وforeach وlimit'
description: 'اقرأ استعلام SAQL سطرًا سطرًا: حمّل مجموعة البيانات، وصفِّ مبكرًا، وجمّع، وابنِ الأعمدة بـ foreach، ثم رتّب وتخطَّ وحدّد الصفوف.'
lang: ar
section: saql
number: 2
slug: how-to-read-a-query
nav: اقرأ استعلامًا
icon: list-ordered
permalink: "/ar/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157
end: 341
moments:
- at: 157
  label: متى تكون SAQL منطقية
- at: 181
  label: 'load: اختر مجموعة البيانات'
- at: 211
  label: 'group: من صفوف كثيرة إلى قليلة'
- at: 225
  label: 'foreach: سطر لكل مجموعة'
- at: 240
  label: التصفية قبل أو بعد
- at: 267
  label: 'offset: تخطَّ الصفوف'
- at: 311
  label: أين تجد الاستعلام
questions:
- q: ماذا تفعل عبارة foreach؟
  a: تعرّف أعمدة النتيجة. لكل صف أو مجموعة تنشئ الحقول التي تسردها، باسم بعد as. تسمى هذه الخطوة الإسقاط (projection).
- q: ما الفرق بين filter قبل foreach وبعده؟
  a: قبل foreach يزيل صفوف مجموعة البيانات قبل الحساب، وهو أسرع أيضًا. بعد foreach يزيل الصفوف الجاهزة ويمكنه استخدام أعمدة محسوبة مثل مجموع.
- q: كم صفًا يُرجع استعلام SAQL دون عبارة limit؟
  a: حتى 10,000. والاستعلامات المصنوعة في المصمم عادة لها حد 2,000 في النص.
snippets:
- title: كل الأجزاء المعتادة بالترتيب
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'دليل SAQL: اكتب استعلامك الأول'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
اقرأ استعلام SAQL من الأعلى إلى الأسفل. يأخذ كل سطر مجموعة صفوف ويغيّرها ويعطيها اسمًا. غالبًا يكون ذلك الاسم `q` في كل سطر، لكنه قد يكون أي شيء.

1. **load** يفتح مجموعة البيانات.
2. **filter** يبقي الصفوف التي تحتاجها. افعل هذا مبكرًا، لأن الصفوف الأقل تسرّع كل خطوة لاحقة.
3. **group** يجمع الصفوف معًا، مثل مجموعة لكل قسم.
4. **foreach** يبني الناتج: صف لكل مجموعة، بالأعمدة التي تسميها.
5. **order** يرتب.
6. **offset** يتخطى صفوفًا. نادرًا ما تحتاجه، لكنه مفيد لـ "كل ما بعد العشرة الأوائل".
7. **limit** يتوقف بعد عدد من الصفوف.

يمكن أن يأتي filter أيضًا بعد `foreach`. عندها يعمل على النتائج الجاهزة، مثل الأقسام فوق المليون فقط.

لترى هذا في بيئتك، ابنِ أي مخطط وبدّل العدسة إلى وضع SAQL. غيّر شيئًا واحدًا في المخطط وتحقق أي سطر تغير.
