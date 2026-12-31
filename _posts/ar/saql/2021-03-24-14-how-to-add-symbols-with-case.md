---
title: أضف رموزًا إلى جدول بـ SAQL case
description: استخدم تعبير case لوضع أسهم أو رموز تعبيرية بجانب الأرقام في جدول قيم، وcoalesce لمعالجة القيم الفارغة قبل مقارنتها.
lang: ar
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: رموز في جدول
icon: smile
permalink: "/ar/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: جدول أسهل في المسح بالعين
- at: 996
  label: coalesce وcase
- at: 1020
  label: ابنِه على جدول قيم
- at: 1048
  label: الجدول النهائي
questions:
- q: في أي عبارة SAQL يمكنك استخدام case؟
  a: في foreach. لا يمكنك استخدامه في filter أو group أو order. أنشئ الحقل بـ case أولًا، ثم استخدم ذلك الحقل في العبارة التالية.
- q: ماذا يُرجع case عندما لا يصح أي شرط ولا يوجد else؟
  a: null. أضف else، ليحصل كل صف على قيمة.
snippets:
- title: تسمية حجم مع رمز
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'دليل SAQL: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
يصعب مسح جدول طويل من الأرقام بالعين. رمز صغير بجانب الرقم يبين فورًا أين تنظر.

لا تحتاج إلى صور. تستطيع SAQL كتابة أي حرف كنص، بما فيه الأسهم والرموز التعبيرية:

1. أنشئ استعلامًا وبدّل إلى جدول قيم بالحقول التي تحتاجها.
2. افتح وضع SAQL.
3. أضف حقلًا بـ `case`. كل `when` تختبر شرطًا و`then` تعطي الرمز.
4. أنهِ بـ `else` و`end`.
5. شغّل الاستعلام.

الأرقام الفارغة تحتاج إلى انتباه. لا يمكن مقارنة null، فيقع الصف في `else`. إذا كان يجب أن يُعدّ المبلغ الفارغ صفرًا، فلفّه بـ `coalesce` أولًا.

أضف كلمة إلى الرمز، مثل "High" أو "Low". اللون وحده لا يساعد من لا يميزون بين الأحمر والأخضر، والنص يعمل أيضًا في ملف مُصدَّر.

للألوان البسيطة حسب العتبة، التنسيق الشرطي على العنصر أسرع ولا يحتاج إلى SAQL.
