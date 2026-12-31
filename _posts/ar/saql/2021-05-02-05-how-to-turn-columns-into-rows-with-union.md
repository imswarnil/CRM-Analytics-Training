---
title: 'SAQL union: حوّل عمودين إلى صفوف'
description: أنشئ تيارًا لكل سنة بأسماء الحقول نفسها واجمعهما بـ union. للنتيجة عمود سنة يعمل على أي مخطط.
lang: ar
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: ضم الصفوف بـ union
icon: rows-3
permalink: "/ar/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: كيف يُبنى الاستعلام
- at: 804
  label: التيارات والحد
- at: 846
  label: 'التيار الأول: العام الماضي'
- at: 915
  label: شغّل بعد كل تغيير
- at: 952
  label: 'التيار الثاني: هذا العام'
- at: 993
  label: اجمعهما بـ union
- at: 1053
  label: العودة إلى مخطط
questions:
- q: ماذا تفعل union في SAQL؟
  a: تضع صفوف تيارين أو أكثر تحت بعضها. يجب أن يكون للتيارات أسماء الحقول والبنية نفسها.
- q: أي تيار يعرضه استعلام SAQL؟
  a: الأخير. التيارات فوقه مجرد خطوات في الطريق، وهذا يساعد عند اختبار استعلام جزءًا جزءًا.
- q: ما الفرق بين union وcogroup؟
  a: تضيف union الصفوف تحت بعضها. وتطابق cogroup المجموعات من تيارين على حقل مشترك وتضع قيمها جنبًا إلى جنب.
snippets:
- title: تياران ونتيجة واحدة
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'دليل SAQL: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
يُرجع الاستعلام أصلًا صفًا واحدًا فيه العام الماضي وهذا العام. ابنِ الآن تيارًا صغيرًا لكل سنة.

1. يأخذ التيار الأول العام الماضي. ينشئ حقلًا نصيًا للسنة وحقلًا للمبلغ.
2. يفعل التيار الثاني الشيء نفسه لهذا العام، باسمي الحقلين نفسيهما تمامًا.
3. تضع `union` أحدهما تحت الآخر.
4. يعمل حد في النهاية على التيار النهائي.

توضع القيم النصية بين علامتي اقتباس مزدوجتين. وأسماء الحقول بين علامتي اقتباس مفردتين. خلطهما يعطي خطأ.

شغّل الاستعلام بعد كل سطر جديد. لا تعرض SAQL إلا التيار الأخير، فترى كل جزء أثناء بنائه. في الفيديو اسم تيار خاطئ في سطر limit يعيد النتيجة القديمة. تحقق من هذا أولًا عندما يبدو أن تغييرًا لا يفعل شيئًا.

قبل أن تختار Done، بدّل من الجدول إلى نوع مخطط. يجب إجراء التغييرات اللاحقة على عوامل التصفية في نص SAQL.
