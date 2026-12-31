---
title: احسب عمر الفرصة في تدفق البيانات
description: احسب عدد أيام فتح الصفقة بـ daysBetween، وأضف تاريخ آخر تشغيل، ثم اربط العقدة الجديدة وشغّل تدفق البيانات دون أخطاء.
lang: ar
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: عمر الفرصة بالأيام
icon: calendar-clock
permalink: "/ar/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: أنشئ حقل عمر رقميًا
- at: 918
  label: كيف يقرأ daysBetween التواريخ
- at: 976
  label: الدقة والمنازل والقيمة الافتراضية
- at: 1010
  label: أضف تاريخ التشغيل
- at: 1058
  label: اربط العقدة الجديدة وشغّل
questions:
- q: كيف تحسب عمر فرصة مفتوحة في SAQL؟
  a: استخدم daysBetween مع تاريخ الإنشاء وnow(). حوّل تاريخ الإنشاء أولًا، مثلًا toDate(CreatedDate_sec_epoch).
- q: ما الدقة (precision) والمنازل (scale) في حقل رقمي؟
  a: الدقة هي العدد الإجمالي للأرقام التي يحملها الحقل. والمنازل كم منها بعد الفاصلة العشرية.
- q: يفشل تدفق بيانات على حقل تاريخ جديد. ما الذي تتحقق منه أولًا؟
  a: تنسيق التاريخ. يجب أن يطابق طريقة كتابة القيمة، بما فيها جزء الوقت إن وُجد.
snippets:
- title: أيام الفتح، للصفقات المفتوحة والمغلقة
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
للصفقة المغلقة، عُدّ من تاريخ الإنشاء إلى تاريخ الإغلاق. وللمفتوحة، عُدّ من تاريخ الإنشاء إلى اليوم.

هناك طريقتان لإعطاء `daysBetween` تاريخًا. يمكنك استخدام الحقل المنتهي بـ `_sec_epoch`، وهو التاريخ كرقم. أو يمكنك تحويل النص بنفسك، وعندئذ يجب أن يتطابق التنسيق تمامًا. تاريخ الإنشاء فيه وقت. وتاريخ الإغلاق لا.

اضبط النوع على Numeric، بمنازل 0 لأنك تريد أيامًا كاملة، وقيمة افتراضية 0.

يخزّن الحقل الثالث وقت التشغيل. ضعه في لوحة معلومات لتعرض مدى قدم البيانات. يحتاج حقل التاريخ إلى تنسيق، والمحرر لا يتحقق منه.

اربط العقدة الآن. افتح عقدة register وغيّر مصدرها، أو اسحب السهم، لكن كن حذرًا لأن زر الحذف قريب. حدّث تدفق البيانات وشغّله بعد كل تغيير صغير.
