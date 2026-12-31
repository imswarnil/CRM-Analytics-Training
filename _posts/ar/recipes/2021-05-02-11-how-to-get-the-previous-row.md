---
title: احصل على الصف السابق بـ lag في وصفة
nav: الصف السابق بـ lag
description: فعّل صيغة الصفوف المتعددة واستخدم lag لقراءة الصف السابق. قسّم حسب الفرصة ورتّب حسب التاريخ، وإلا تحصل على قيمة صفقة أخرى.
lang: ar
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/ar/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: لقطات للصفقات نفسها
- at: 605
  label: المبلغ السابق
- at: 646
  label: فعّل صيغة الصفوف المتعددة
- at: 764
  label: قسّم حسب الفرصة
- at: 789
  label: رتّب حسب تاريخ اللقطة
- at: 873
  label: افعل الشيء نفسه للمرحلة
questions:
- q: ما هي دالة النافذة في وصفة؟
  a: صيغة تستطيع قراءة صفوف أخرى في المجموعة نفسها، مثل الصف السابق أو إجمالي تراكمي. وبخلاف التجميع، تبقي كل صف.
- q: يُرجع lag مبلغ فرصة مختلفة. ما الخطأ؟
  a: التقسيم مفقود أو يستخدم الحقل الخاطئ. قسّم حسب معرّف الفرصة حتى لا تقرأ الصيغة عبر صفقتين أبدًا.
snippets:
- title: المبلغ السابق (مع تفعيل Multiple row formula)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger: أفضل ممارسات منصة بيانات CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
يحمل ملف العينة الفرص القليلة نفسها في عدة تواريخ. تريد أن ترى في كل صف ما كان المبلغ قبل تاريخ.

الصيغة العادية ترى صفًا واحدًا في كل مرة. لقراءة صفوف أخرى، افتح **Custom Formula** وفعّل **Multiple row formula**. ثم اضبط:

- **الصيغة:** `lag(Amount)`، التي تقرأ الصف السابق.
- **Partition by:** الفرصة. تُحفظ الصفوف في مجموعات منفصلة، فلا تحصل صفقة على قيمة أخرى أبدًا.
- **Order by:** تاريخ اللقطة، تصاعديًا. "قبل" لا معنى لها دون ترتيب.

اختر نوع الناتج، وسمِّ الحقل "Previous Amount" واضغط Apply. افعل الشيء نفسه بحقل المرحلة واختر نصًا ناتجًا.

الصف الأول لكل صفقة لا شيء قبله، فهو null. وهذا ليس صفرًا. للنص يمكنك ضبط قيمة افتراضية مثل "N/A".

تعمل `lead` بالطريقة نفسها في الاتجاه الآخر. وتسرد Salesforce البقية، مثل `first_value` و`rank`، في صفحة المساعدة عن دوال النافذة.
