---
title: اربط لوحة المعلومات بمكونات Lightning
nav: أحداث Lightning
description: مع Analytics SDK يمكن لضغطة على لوحة المعلومات تحديث مكون Lightning، ويمكن للمكون تصفية اللوحة في الصفحة نفسها.
lang: ar
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/ar/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: ما فائدة SDK
- at: 274
  label: المهارات التي تحتاجها
- at: 286
  label: ضغطة يسمعها الآخرون
- at: 315
  label: أين تقرأ المزيد
questions:
- q: كيف يضبط مكون Lightning عامل تصفية على لوحة معلومات مضمنة؟
  a: يطلق الحدث wave:update مع عامل التصفية كنص JSON، واسم المطور للوحة المعلومات والنوع "dashboard".
- q: متى يكون SDK أكثر مما يلزم للوحة مضمنة؟
  a: عندما تحتاج فقط إلى التصفية حسب السجل الموجود في الصفحة. لمكون لوحة المعلومات في Lightning App Builder إعداد تصفية لذلك ولا يحتاج إلى كود.
snippets:
- title: صفِّ لوحة معلومات مضمنة من مكون Aura
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: 'Salesforce Developers: مثال على حدث التحديث'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: مثال على حدث selectionChanged'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
يمكنك وضع لوحة معلومات في صفحة Lightning دون كود. أما Analytics SDK فللخطوة التالية: عندما يجب أن تتفاعل اللوحة والمكونات الأخرى في الصفحة مع بعضها.

وهو يعمل بالأحداث، في الاتجاهين:

- **من لوحة المعلومات.** يحدد المستخدم عمودًا. ترسل اللوحة `wave:selectionChanged` مع الصفوف المحددة، ويمكن لمكونك عرض السجل المطابق.
- **إلى لوحة المعلومات.** يختار المستخدم قيمة في مكونك. يرسل `wave:update`، وتصفّي اللوحة نفسها.

تحتاج إلى بعض تطوير Salesforce لذلك: المكونات والأحداث وJavaScript. وهي مهارة جيدة إلى جانب بناء اللوحات، لأن قليلين يعرفون الجانبين.

عندما لا يفعل عامل التصفية شيئًا، تحقق من الأسماء أولًا. يحتاج الحدث إلى اسم المطور للوحة المعلومات ولمجموعة البيانات، لا إلى التسميات التي تراها على الشاشة. الاسم الخاطئ لا يعطي عادة خطأ ظاهرًا.

جرّب إعداد التصفية في مكون اللوحة القياسي قبل أن تكتب كودًا. فهو يكفي لكثير من صفحات السجلات.
