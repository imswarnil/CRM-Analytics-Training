---
title: أظهر جدولًا وأخفه بصفحات لوحة المعلومات
nav: إظهار جدول وإخفاؤه
description: اربط صفحتي لوحة المعلومات بزري Show Details وHide Details، فيبدو الجدول كأنه يُفتح ويُغلق. ثم اختبر الزرين في المعاينة.
lang: ar
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/ar/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: أفسح مكانًا للزر الثاني
- at: 245
  label: اربط Details بالعودة إلى Summary
- at: 258
  label: اختبر الزرين في المعاينة
- at: 300
  label: اجعل صورة قابلة للضغط
questions:
- q: كيف تُظهر عنصرًا أو تخفيه في لوحة معلومات دون كتابة كود؟
  a: أنشئ صفحتين متطابقتين إلا في ذلك العنصر، وصِل بينهما بعناصر رابط تنتقل إلى صفحة في التخطيط.
- q: كيف تجعل صورة في لوحة معلومات تفتح صفحة أخرى؟
  a: ضع الصورة خلفية لحاوية وضع فوقها عنصر رابط شفافًا. يضغط المستخدم على الرابط لكنه يرى الصورة.
snippets:
- title: عنصر رابط يفتح صفحة أخرى (JSON لوحة المعلومات)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
links:
- title: 'Salesforce Developers: مثال على JSON للوحة المعلومات'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
الصفحتان موجودتان الآن. ما ينقص هو الطريق بينهما.

1. في **Summary**، حدد عنصر الرابط، واختر **Page in Layout** وجهةً ثم اختر **Details**.
2. افتح **Details**. أبقِ الجدول وحرّك العناصر إلى الأسفل لتوفير مكان للزر.
3. أضف عنصر رابط بنص "Hide Details" ووجّهه إلى **Summary**.
4. عاين لوحة المعلومات واضغط الزرين.

ضع الزرين في المكان نفسه تمامًا. عندها ترى العين زرًا واحدًا يتغير نصه، ويبدو الجدول كأنه يُفتح ويُغلق.

إذا لم يفعل زر شيئًا، فتحقق من وجهته أولًا. عنصر الرابط الجديد لا تُضبط له صفحة، ومن السهل نسيان ذلك في الصفحة الثانية.

الفكرة نفسها تصلح مع صورة. أعط حاوية صورة خلفية، وضع فوقها رابطًا شفافًا، فيأخذ الضغط على الصورة المستخدم إلى حيث تريد.
