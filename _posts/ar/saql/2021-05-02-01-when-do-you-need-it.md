---
title: متى تحتاج إلى SAQL؟
description: SAQL لغة الاستعلام وراء كل مخطط في CRM Analytics. ابنِ قدر ما تستطيع في جدول مقارنة أولًا واكتب SAQL لما يبقى فقط.
lang: ar
section: saql
number: 1
slug: when-do-you-need-it
nav: متى تكتب SAQL
icon: lightbulb
permalink: "/ar/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: ما هي SAQL
- at: 28
  label: انظر إلى جدول المقارنة أولًا
- at: 70
  label: المجموع التراكمي والترتيب والتغير
- at: 125
  label: أين يعمل الاستعلام
- at: 155
  label: ماذا تعني الحروف
questions:
- q: ماذا تجرب قبل أن تكتب SAQL؟
  a: أولًا مخطط عادي، ثم جدول مقارنة بصيغه وعوامل تصفية الأعمدة. وإذا كانت القيمة تخص صفوفًا مفردة وتحتاجها لوحات كثيرة، فابنِها في الوصفة.
- q: أين يعمل استعلام SAQL؟
  a: في محرك استعلام CRM Analytics، عندما تطلب العدسة أو لوحة المعلومات البيانات. وهو لا يغيّر مجموعة البيانات.
snippets:
- title: ما هو المخطط العمودي البسيط في SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'دليل SAQL: اكتب استعلامك الأول'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL اختصار لـ Salesforce Analytics Query Language. كل مخطط تبنيه بالنقر يصبح SAQL في الخلفية. وكتابتها بنفسك تعني أن تغيّر ذلك النص.

تقدّم خطوة خطوة قبل أن تكتب أي شيء:

1. هل يستطيع مخطط عادي الإجابة عن السؤال؟
2. إن لم يستطع، فهل يستطيع **compare table**؟ فيه المجاميع التراكمية والترتيب والتغير عن الفترة السابقة والنوافذ المنزلقة وعامل تصفية منفصل لكل عمود.
3. هل يجب أن تكون القيمة حقلًا في مجموعة البيانات، يُصنع في وصفة؟
4. إذا ظل الجواب لا، فاستخدم SAQL.

وحتى حينها، ابدأ في جدول المقارنة. ابنِ ما تستطيع من الأعمدة وعوامل التصفية، وافتح عرض SAQL بعد ذلك. تحصل على أسماء حقول صحيحة وعوامل تصفية تاريخ مجانًا، ولا تغيّر إلا الجزء الأخير.

يعمل الاستعلام من جديد كلما فتح أحد لوحة المعلومات أو صفّاها. الحساب الثقيل الذي هو نفسه للجميع من الأفضل أن يُنجز مرة واحدة، أثناء تحميل البيانات.
