---
title: 'احصل على تنبؤ عبر API: الدرجة والأسباب والتحسينات'
nav: تنبأ عبر API
description: يرسل نظام آخر قيم الحقول إلى Salesforce ويستقبل تنبؤًا. شاهد الطلب والإعدادات التي تحتاجها للأسباب والتحسينات.
lang: ar
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/ar/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: الطريقة الثالثة لاستخدام تنبؤ
- at: 1010
  label: أرسل الحقول واستقبل جوابًا
- at: 1023
  label: ما لا يُرجعه تدفق البيانات
- at: 1039
  label: أين تجد الوثائق
- at: 1068
  label: الطرق الثلاث معًا
questions:
- q: يُرجع استدعاء API درجة دون أسباب. لماذا؟
  a: 'منذ إصدار API 50.0، يُرجع التنبؤ فقط افتراضيًا. اطلب المزيد في الإعدادات: maxMiddleValues لأهم الأسباب وmaxPrescriptions للتحسينات.'
- q: كم سجل Salesforce يمكنك تقييمه في طلب API واحد؟
  a: حتى 200 معرّف سجل. لأكثر من ذلك، قسّمها على عدة طلبات أو استخدم مهمة تقييم بالجملة.
snippets:
- title: طلب إلى POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: احصل على تنبؤات بطلبات REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
يمكن لمتجر ويب أو أداة تخطيط استخدام التنبؤ نفسه. ترسل طلبًا إلى Salesforce بثلاثة أشياء: معرّف التنبؤ، وأسماء الأعمدة، وصف قيم أو أكثر. للإجابة تنبؤ لكل صف، بالترتيب نفسه.

يمكنك أيضًا إرسال معرّفات سجلات Salesforce، إذا كان التنبؤ يخص ذلك الكائن. عندها تقرأ Salesforce القيم بنفسها.

يمكن لـ API إرجاع الدرجة والأسباب الرئيسية والتحسينات المقترحة. عليك طلب الأخيرين في الإعدادات. تدفق البيانات في هذا الفيديو يعطي الدرجة فقط.

تحتاج إلى ترخيص يشمل Einstein Discovery، ومطور لبناء الاستدعاء.

الآن تعرف الطرق الثلاث:

- **صفحة السجل**، لقرار عن سجل واحد
- **مجموعة البيانات**، للقوائم واللوحات والاختبارات الهادئة
- **API**، لكل ما هو خارج Salesforce

يمكنها كلها استخدام النموذج نفسه، فتدربه مرة وتختار المكان المناسب للمستخدم.
