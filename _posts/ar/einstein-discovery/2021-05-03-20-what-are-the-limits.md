---
title: حدود Einstein Discovery وما تفعله بعد النشر
nav: الحدود والخطوات التالية
description: اعرف حدود الصفوف والأعمدة قبل التخطيط، وابحث عن الأرقام الحالية في Salesforce Help، وراقب كل نموذج بعد نشره.
lang: ar
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/ar/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: النشر وسجل الإصدارات
- at: 1265
  label: تدرب ببيانات تعرفها
- at: 1278
  label: الحدود في بيئة مجانية
- at: 1296
  label: أين تجد الحدود
- at: 1327
  label: حدود التنبؤات
- at: 1352
  label: راقب ما تنشره
questions:
- q: كم صفًا وعمودًا يحتاج نموذج Einstein Discovery؟
  a: '400 صف على الأقل بنتيجة معروفة و3 أعمدة: متغير النتيجة ومدخلان. والحد الأقصى 20 مليون صف.'
- q: أي الحدود تهم عندما سيرى آلاف المستخدمين تنبؤًا؟
  a: عدد التنبؤات التي تستطيع بيئتك تشغيلها في فترة. عُدّ السجلات التي تُقيَّم، وكم مرة تتغير، وأي تقييم بالجملة، ثم قارن بترخيصك.
links:
- title: 'Salesforce Help: سعات Einstein Discovery ومتطلباته'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead: انشر نموذجًا'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
عندما يعجبك النموذج، يمكنك نشره من الشاشة نفسها. يحتفظ سجل الإصدارات بالتشغيلات الأقدم، فيمكنك الرجوع.

قبل التخطيط لمشروع حقيقي، ابحث عن الحدود. ابحث في Salesforce Help عن "Einstein Discovery Capacities and Requirements". أهمها لبناء نموذج:

- 400 صف على الأقل تكون نتيجتها معروفة
- 20 مليون صف على الأكثر
- 3 أعمدة على الأقل: متغير النتيجة واثنان آخران

تسمح بيئات التدريب المجانية بأقل من البيئة المدفوعة. الأرقام في الفيديو من الذاكرة ومن 2021، فتحقق من الصفحة الحالية.

وهناك أيضًا حدود على عدد التنبؤات التي يمكنك تشغيلها. اضرب عدد السجلات في عدد مرات تغيرها قبل أن تعد الشركة كلها بالدرجات.

بعد النشر، افتح Model Manager من وقت لآخر. ابحث عن التنبيهات وانخفاض الدقة.

للتدرب، حمّل ملفًا عن شيء تعرفه جيدًا، من العمل أو من هواية. ستلاحظ الرؤى الغريبة أسرع بكثير من بيانات شخص آخر.
