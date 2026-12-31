---
title: عقدة filter في التدفق أم تصفية sfdcDigest؟
description: التصفية على عقدة sfdcDigest قد تزيل صفوفًا من مجموعات أخرى أيضًا. اعرف متى تستخدم عقدة filter ومتى تصفّي الكائن المصدر.
lang: ar
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: عقدة filter أم digest
icon: funnel
permalink: "/ar/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: أضف عقدة filter
- at: 1410
  label: خطر التصفية على digest
- at: 1473
  label: التصفية من المصدر عن قصد
questions:
- q: على أي مستويات يمكنك تصفية بيانات Salesforce قبل وصولها إلى مجموعة بيانات؟
  a: على الكائن المتصل، فتُزال الصفوف لكل ما يستخدمه، أو في عقدة filter، وهي تؤثر في ذلك الفرع من تدفق البيانات فقط.
- q: لماذا قد تفاجئ تصفية على عقدة sfdcDigest فريقًا آخر؟
  a: يمكن لمزامنة البيانات أن تغذي تدفقات كثيرة بكائن متزامن واحد. قد تزيل التصفية الموضوعة هناك صفوفًا تحتاجها مجموعة أخرى.
snippets:
- title: عقدة filter بـ SAQL
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: استخرج بيانات Salesforce إلى CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
لعقدة sfdcDigest مربع لشروط التصفية. كن حذرًا معه. مع مزامنة البيانات قد تشترك تدفقات كثيرة في كائن متزامن واحد. إذا قصرت الفرص على هذه السنة لمجموعتك، قد يفقد فريق آخر يحتاج كل السنوات صفوفًا ولن يعرف السبب.

قاعدة بسيطة:

- لتصفية **مجموعة بيانات واحدة**، أضف عقدة filter بعد digest.
- لإبقاء الصفوف خارج **كل مجموعات البيانات**، صفِّ الكائن المتصل في إعدادات المزامنة. افعل ذلك عن قصد، وأخبر الآخرين.
