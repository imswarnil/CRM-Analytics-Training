---
title: صفِّ استعلام SOQL بربط (binding)
description: مرر القيم المحددة في لوحة إلى استعلام SOQL حي. تبني دالة join القائمة المقتبسة التي تحتاجها عبارة WHERE.
lang: ar
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: صفِّ استعلام SOQL
icon: plug-zap
permalink: "/ar/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: تعرّف على خطوة SOQL
- at: 885
  label: عبارة WHERE مع ربط
- at: 912
  label: ما تُرجعه دالة column
- at: 928
  label: join تضيف علامات الاقتباس والفواصل
- at: 966
  label: البيانات الحية والمجموعة قد تختلفان
questions:
- q: لماذا لا ينجح column مع asObject داخل استعلام SOQL؟
  a: استعلام SOQL نص ويحتاج إلى قيم بين علامتي اقتباس مفردتين وفواصل بينها. تبني دالة join ذلك النص من القائمة.
- q: يعرض استعلام مباشر مراحل أقل من مخطط المجموعة بجانبه. هل هذا خلل؟
  a: ليس دائمًا. يقرأ الاستعلام المباشر السجلات الحية، والمجموعة قديمة بقدر آخر تشغيل لها. ربما تغيرت مرحلة منذئذ.
snippets:
- title: استعلام SOQL يتبع التحديد
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: ماذا تفعل join
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: دوال معالجة البيانات
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
يذهب الاستعلام المباشر إلى Salesforce مباشرة، فيجب أن يكون نصه SOQL صحيحًا. وقائمة من ربط ليست كذلك. تحتاج القيم إلى علامات اقتباس مفردة وفواصل.

تقوم `join` بهذا العمل. تأخذ قائمة وتضع رمزًا بين العناصر. مع `','` كرمز، تصبح ثلاث مراحل نصًا واحدًا بعلامات اقتباس بينها. تكتب أنت علامة الاقتباس الأولى والأخيرة، حول الربط.

1. يجمع `column` أسماء المراحل المحددة.
2. تضع `join` الرمز بينها.
3. يكتب `asString` النتيجة في الاستعلام.

إذا لم يُحدد شيء، فليس للاستعلام قيمة مفيدة. اجعل المصدر تحديدًا مطلوبًا، أو أضف قيمة افتراضية.

في المثال حُددت ثلاث مراحل ولا ترجع إلا اثنتان. كانت المجموعة أقدم من السجلات الحية. أخبر مستخدميك أي المخططات حية، وإلا فسيبلغون عن خطأ.

وهناك أيضًا دالة أحدث، `asSQLWhere`، يمكنها كتابة شرط كامل لـ SOQL.
