---
title: 'SAQL cogroup: inner أم left أم right أم full؟'
description: بعض الأشهر فيها صفقات دون حالات، وأخرى حالات فقط. اختر نوع cogroup الصحيح، واستخدم coalesce حتى لا يفقد أي شهر اسمه أو قيمته.
lang: ar
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: left أو right أو full
icon: git-compare
permalink: "/ar/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: طابق على السنة والشهر
- at: 1754
  label: مثال بأشهر ناقصة
- at: 1793
  label: full تبقي كل الأشهر
- at: 1824
  label: التواريخ التي تعرضها تقرر
- at: 1884
  label: شغّله واستخدم مخططًا مركبًا
- at: 1946
  label: مخططان قد يكفيان
questions:
- q: على ماذا تحصل من cogroup دون left أو right أو full؟
  a: cogroup داخلي (inner). تبقى المجموعات الموجودة في التيارين فقط، وتُسقط البقية.
- q: بعد cogroup كامل، بعض الصفوف بلا شهر. لماذا؟
  a: أسقطت الشهر من تيار واحد، وهذه المجموعات موجودة في الآخر فقط. استخدم coalesce لأخذ الشهر من التيار الذي يملكه.
snippets:
- title: أبقِ كل شهر من الطرفين
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'دليل SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
نادرًا ما يكون للمجموعتين الأشهر نفسها. تخيل صفقات من يناير إلى أبريل وحالات من مارس إلى يونيو. الكلمة بعد الحقل الأول تقرر ما تبقيه:

- لا شيء: مارس وأبريل فقط، الأشهر الموجودة في الاثنتين
- **left**: كل أشهر المجموعة الأولى
- **right**: كل أشهر المجموعة الثانية
- **full**: الأشهر الستة كلها

ثم يأتي خيار ثانٍ ينساه الناس: أي تاريخ تعرضه. يستخدم المثال `full` لكنه يأخذ الشهر من الفرص فقط. عندها لا يكون للأشهر التي فيها حالات فقط تاريخ خاص. إذا أردت الستة على المحور، فخذ الشهر من أي طرف بـ `coalesce`.

المجموع الناقص null. إذا كان الصفر هو الجواب الصادق، فاستخدم `coalesce` هناك أيضًا.

هل تحتاج إلى مخطط واحد أصلًا؟ مخططان، أحدهما فوق الآخر، يرويان القصة نفسها ولا يحتاجان إلى SAQL، ولكل منهما عوامل تصفيته.
