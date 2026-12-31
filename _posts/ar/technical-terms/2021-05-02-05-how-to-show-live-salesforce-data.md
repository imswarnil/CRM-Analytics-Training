---
title: اعرض بيانات Salesforce الحية بخطوة SOQL
nav: بيانات حية بـ SOQL
description: خطوة SOQL تقرأ Salesforce مباشرة، فتعرض اللوحة حالات اليوم قبل تشغيل مهمة البيانات التالية. استخدمها لرقم أو رقمين فقط.
lang: ar
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/ar/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: لماذا قد تكون أرقام مجموعة البيانات قديمة
- at: 456
  label: استعلم من Salesforce مباشرة
- at: 480
  label: انتبه للأداء
questions:
- q: يجب أن تعرض لوحة الحالات المنشأة في الساعة الأخيرة. مجموعة البيانات تتحدث ليلًا. ماذا تقترح؟
  a: أضف خطوة SOQL لذلك الرقم الواحد، لتقرأ Salesforce مباشرة. وأبقِ الباقي على مجموعة البيانات، لأن كثرة خطوات SOQL تبطئ اللوحة.
- q: كيف تتصرف خطوة SOQL مع التصفية المتبادلة (faceting)؟
  a: لا تدعمها. إذا كان يجب أن يصفّي الضغط في مكان آخر النتيجة، فعليك تمرير التحديد بربط (binding).
snippets:
- title: عدّ الحالات المفتوحة اليوم
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers: نوع الخطوة soql'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
مجموعة البيانات نسخة. إذا عملت آخر مهمة عند منتصف الليل، فالحالة التي فُتحت هذا الصباح ليست فيها. هذا لا بأس به لمعظم المخططات. أما لرقم مثل "الحالات المفتوحة اليوم لهذا الحساب" فلا.

**خطوة SOQL** تحل هذا. تتخطى مجموعة البيانات وتسأل Salesforce مباشرة كل مرة تُحمَّل فيها اللوحة. يُكتب الاستعلام بلغة SOQL، وهي اللغة نفسها التي يستخدمها مطورو Salesforce، ويوضع في JSON لوحة المعلومات.

اعرف ثلاثة أشياء قبل استخدامها:

- يجب أيضًا سرد كل حقل في الاستعلام كنص أو رقم أو مجموعة.
- يحتاج المشاهد إلى صلاحية الوصول إلى الكائن وحقوله، ولا يحصل إلا على السجلات التي يسمح له Salesforce برؤيتها.
- لا تشارك في التصفية المتبادلة مع المخططات الأخرى.

وهي أيضًا تضيف عملًا على النظام الحي وأبطأ من استعلام على مجموعة البيانات. واحدة أو اثنتان لكل لوحة لا بأس. وإذا كانت معظم مخططاتك تحتاج إلى بيانات حية، فتقرير Salesforce هو الأداة الأفضل غالبًا.
