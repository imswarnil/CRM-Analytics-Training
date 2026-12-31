---
title: اقرأ قائمة اختيار متعددة إلى مجموعة بيانات
nav: قوائم الاختيار المتعدد
description: علّم قائمة الاختيار المتعدد بأنها متعددة القيم واضبط فاصلها، فيعدّ CRM Analytics كل اختيار لا النص كله كقيمة واحدة.
lang: ar
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/ar/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: من أين تأتي هذه الحقول
- at: 43
  label: عدّل الحقل في تدفق البيانات
- at: 77
  label: اضبط الفاصل
questions:
- q: يعرض مخطط حسب قائمة اختيار متعدد أعمدة مثل "Email;Phone". كيف تصلح ذلك؟
  a: أخبر CRM Analytics أن الحقل متعدد القيم وأعط الفاصل، وهو الفاصلة المنقوطة لقوائم اختيار Salesforce. عندها يصبح كل اختيار قيمة مستقلة.
- q: لماذا قد يزيد مجموع مخطط مجمَّع حسب حقل متعدد القيم على الإجمالي؟
  a: السجل الذي له اختياران يُعد مرة تحت كل اختيار. الأعمدة صحيحة كل على حدة، لكن لا يمكنك جمعها معًا.
snippets:
- title: حقل متعدد القيم في عقدة digest في تدفق بيانات
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: الحقول متعددة القيم في SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
تحمل بعض الحقول أكثر من قيمة في السجل الواحد: قائمة اختيار متعدد، أو قائمة أعضاء فريق، أو عمود CSV فيه أسماء مفصولة بفواصل.

دون مساعدة، يقرأ CRM Analytics مثل هذا الحقل كنص طويل واحد. تصبح "Customer;Partner" قيمة مستقلة بجانب "Customer" و"Partner"، ويفوّت عامل تصفية على Customer ذلك السجل.

يتم الإصلاح حيث يُقرأ الكائن، في تدفق البيانات:

1. افتح عقدة digest للكائن.
2. اذهب إلى الحقول المحددة وعدّل الذي تريده.
3. علّمه بأنه متعدد القيم.
4. أدخل الفاصل. وهو الفاصلة المنقوطة لقوائم الاختيار المتعدد في Salesforce.

الآن يوجد السجل ذو الاختيارين تحت كليهما. إذا قال سجل "Customer" وقال آخر "Customer;Client"، يعطي العدّ لقيمة Customer اثنين.

منشئ مجموعة البيانات البسيط لا يملك هذا الإعداد، فتحتاج إلى محرر تدفق البيانات. تحقق من الفاصل بسجل حقيقي، لأن الخاطئ لا يعطي أي خطأ وتبقى النصوص الطويلة كما هي.
