---
title: شرح تدفق البيانات وXMD وJSON اللوحة وSAQL
nav: أربعة مصطلحات
description: 'أربع كلمات تقنية بلغة بسيطة: تدفقات البيانات والوصفات تحضّر البيانات، وXMD يضبط مظهر الحقول، وJSON يصف اللوحة، وSAQL هو الاستعلام.'
lang: ar
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/ar/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: كل مخطط مجموعة تعليمات
- at: 251
  label: تدفقات البيانات والوصفات
- at: 266
  label: 'XMD: التسميات والتنسيقات والألوان'
- at: 292
  label: JSON لوحة المعلومات
- at: 306
  label: SAQL
questions:
- q: ما هو XMD في CRM Analytics؟
  a: 'البيانات الوصفية الموسّعة: ملف JSON مرفق بمجموعة بيانات يحمل تسميات الحقول وتنسيقات الأرقام والألوان والإجراءات. يغيّر مظهر البيانات لا البيانات.'
- q: ما هي SAQL، وهل عليك معرفتها؟
  a: هي لغة الاستعلام وراء العدسات ولوحات المعلومات. يكتبها المنشئ نيابة عنك، فلا تحتاجها إلا للاستعلامات التي لا يستطيع المنشئ عملها.
snippets:
- title: 'استعلام SAQL صغير: المبلغ حسب المرحلة'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: نظرة عامة على JSON لوحة المعلومات'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: بنية ملف XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
المخطط نتيجة تعليمات: أي بيانات، وأي تصفية، وأي تجميع، وأي مقياس، وأي نوع مخطط، وأي ألوان. والكلمات التقنية أسماء للأماكن التي تعيش فيها هذه التعليمات.

- **تدفقات البيانات والوصفات** تنقل البيانات من المصدر إلى مجموعة بيانات وتغيّرها في الطريق.
- **XMD** (البيانات الوصفية الموسّعة) يخص مجموعة بيانات. يخزّن التسميات وتنسيقات الأرقام والألوان والإجراءات. اعتبره الطلاء: يغيّر المظهر، لا القيم أبدًا.
- **JSON لوحة المعلومات** هو اللوحة مكتوبة كنص. يسرد كل استعلام وكل عنصر، ويقول كيف يؤثر بعضها في بعض.
- **SAQL** لغة الاستعلام. ابنِ مخططًا بالنقر فيكتب CRM Analytics الـ SAQL لك. ولا تكتبها بنفسك إلا عندما لا يكفي النقر.

الأولان في طبقة البيانات، والأخيران في لوحة المعلومات.

في البداية يكفي أن تعرف عن أيها يتحدث زميلك.
