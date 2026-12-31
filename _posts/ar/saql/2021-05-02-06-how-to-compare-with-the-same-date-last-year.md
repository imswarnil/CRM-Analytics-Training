---
title: منذ بداية العام مقابل التاريخ نفسه العام الماضي
description: قارن هذا العام حتى الآن بالأيام نفسها من العام الماضي. دع المصمم يكتب تصفيتي التاريخ، ثم غيّر تاريخ النهاية في SAQL.
lang: ar
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: التاريخ نفسه العام الماضي
icon: calendar-check
permalink: "/ar/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: السؤال وراء التصفية
- at: 1136
  label: عمودان في جدول مقارنة
- at: 1165
  label: هذا العام حتى الآن
- at: 1181
  label: استنسخه للعام الماضي
- at: 1216
  label: غيّر تاريخ النهاية في SAQL
questions:
- q: لماذا يكون من المضلل مقارنة منذ بداية العام بالعام السابق كاملًا؟
  a: للعام السابق اثنا عشر شهرًا ولهذا العام بعضها فقط. تبدو المبيعات في انخفاض حتى وهي تنمو.
- q: كيف تكتب العام الماضي حتى اليوم نفسه في SAQL؟
  a: استخدم نطاقًا من "1 year ago" إلى "current day - 1 year". يعني الجزء الأول بداية السنة التقويمية السابقة.
snippets:
- title: هذا العام حتى الآن والأيام نفسها العام الماضي
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'دليل SAQL: التصفية حسب الوقت'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"هل نحن متقدمون على العام الماضي؟" سؤال عادل فقط إذا غطى الطرفان عدد الأيام نفسه. تستطيع تصفية التاريخ أن تعطيك هذا العام حتى اليوم، لكن الجزء نفسه من العام الماضي يحتاج إلى تغيير صغير.

1. ابدأ بمجموع المبلغ في compare table.
2. صفِّ العمود الأول حسب تاريخ الإغلاق، من العام الحالي حتى اليوم.
3. استنسخه واضبط تصفية النسخة على العام السابق. هذا مجرد نموذج.
4. أعط العمودين اسمين واضحين.
5. افتح SAQL وانظر إلى نطاق التاريخ الثاني. يمتد من "1 year ago" إلى "1 year ago"، أي العام الماضي كله.
6. غيّر النهاية إلى `current day - 1 year` وشغّل الاستعلام.

التواريخ النسبية تتحرك من تلقاء نفسها، فيظل المخطط صحيحًا غدًا.

في هذه النطاقات يعني "1 year ago" السنة التقويمية كلها. ومع `current day - 1 year` تحصل على اليوم بالضبط.
