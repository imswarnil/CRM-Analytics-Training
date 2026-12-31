---
title: 'Einstein Discovery للتقارير: استخدم زر Analyze'
nav: حلّل تقريرًا
description: اضغط Analyze على تقرير Salesforce لترى أي القيم تظهر أكثر أو أقل من المتوقع، ثم ابحث في الرؤى وصفّها.
lang: ar
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/ar/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: ما كان يُسمى من قبل
- at: 28
  label: زر Analyze
- at: 42
  label: تحليل التكرار
- at: 79
  label: ابحث عن قيمة
- at: 106
  label: اعرض الرؤى السلبية فقط
questions:
- q: ماذا تحتاج قبل أن يعمل زر Analyze على تقرير؟
  a: ترخيص CRM Analytics Plus، وإذن "Can Run Einstein Discovery for Reports"، وتقرير جدولي أو ملخص فيه عمودان على الأقل و50 صفًا على الأقل.
- q: هل تحتاج إلى مجموعة بيانات لاستخدام Einstein Discovery للتقارير؟
  a: لا. يعمل على صفوف التقرير نفسه، فلا حاجة إلى مزامنة البيانات أو بناء وصفة أولًا.
- q: ما حدود حجم التقرير الذي تحلله؟
  a: حتى 50 عمودًا و500,000 صف. استبعد أعمدة المعرّفات والأعمدة التي فيها أكثر من 100 قيمة مختلفة.
links:
- title: 'Trailhead: اكتشف رؤى جديدة في التقارير'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
لا تحتاج إلى مجموعة بيانات للحصول على رؤى. يعمل Einstein Discovery للتقارير، الذي كان اسمه Einstein Data Insights، على تقرير Salesforce عادي.

1. افتح التقرير واضغط **Analyze**.
2. في المرة الأولى يبدأ تحليل تكرار من تلقاء نفسه.
3. اقرأ الرؤى في اللوحة.

تحليل التكرار يعدّ الصفوف. يخبرك أي القيم تظهر أكثر أو أقل مما تتوقع. في المثال، إكسسوارات السيارات هي أكثر مجموعات المستلزمات شيوعًا. وهي أيضًا أكثر شيوعًا بين الصفقات الرابحة وفي منطقة Mid-Atlantic.

للعثور على ما تحتاجه، اكتب عمودًا أو قيمة في مربع البحث، أو استخدم عامل تصفية الرؤى الإيجابية والسلبية. في هذا التحليل، لا تعني السلبية شيئًا سيئًا. تعني أن القيمة تظهر أقل من غيرها.

إذا كان الزر مفقودًا، فتحقق من الترخيص والإذن أولًا. ثم تحقق من نوع التقرير: يجب أن يكون جدوليًا أو ملخصًا، وفيه 50 صفًا على الأقل.
