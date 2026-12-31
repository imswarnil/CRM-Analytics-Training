---
title: 'أنواع الاستعلامات: aggregateflex وsaql وsoql'
description: يحدد نوع الاستعلام كيف تكتب الربط. تعلّم التعرف على خطوات aggregateflex وgrain وsaql وstaticflex وsoql في JSON اللوحة.
lang: ar
section: bindings
number: 2
slug: query-types-explained
nav: أنواع الاستعلامات
icon: layers
permalink: "/ar/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex، الصيغة المدمجة
- at: 444
  label: Grain، جدول القيم القديم
- at: 469
  label: استعلامات SAQL
- at: 519
  label: استعلامات مخصصة بقيمك الخاصة
- at: 574
  label: الاستعلامات المباشرة وApex
- at: 674
  label: 'مثال: اقرأ المستخدم المسجّل دخوله'
questions:
- q: ما هو الاستعلام بالصيغة المدمجة (compact form)؟
  a: هو استعلام مخزن كخصائص JSON منفصلة، مثل المقاييس والمجموعات وعوامل التصفية. تحصل عليه عندما تبني مخططًا بالنقر، ونوعه المعتاد aggregateflex.
- q: متى تستخدم خطوة Apex؟
  a: عندما لا تستطيع مجموعة بيانات ولا SOQL إعطاء البيانات، مثلًا عندما يجب استدعاء API أخرى أو تشغيل منطق معقد. تحتاج إلى صنف Apex REST ومطور يعتني به.
- q: هل تشارك خطوة soql في التصفية المتبادلة؟
  a: لا. يمكن لنتائجها أن تصفّي استعلامات أخرى، لكن عليك كتابة ذلك الربط بنفسك.
snippets:
- title: السؤال نفسه بالصيغة المدمجة
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: وكـ SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
قبل أن تربط استعلامًا، انظر إلى نوعه في JSON. يخبرك النوع أي شكل يجب أن تكون عليه القيمة.

- **aggregateflex** هو ما تحصل عليه بالنقر. المقاييس والمجموعات وعوامل التصفية خصائص منفصلة. يسميه الناس الصيغة المدمجة.
- **grain** النوع الأقدم لجداول الصفوف المفردة. لا تزال تصادفه في اللوحات القديمة.
- **saql** يحمل الاستعلام كله كسطر نص واحد.
- **staticflex** استعلام مخصص. تكتب القيم بنفسك، غالبًا لزر تبديل. كان يسمى من قبل خطوة ثابتة (static step).
- **soql** يقرأ كائنات Salesforce مباشرة، بصلاحيات الشخص الذي ينظر.
- **apex** يستدعي صنف Apex الخاص بك.

المثال الأخير يطلب من كائن User سجلًا واحدًا، هو الشخص المسجّل دخوله. ويمكن لربط بعدها عرض ذلك الاسم.

إذا نسخت ربطًا من استعلام مدمج إلى استعلام SAQL، فغالبًا سيفشل، لأن أحدهما يتوقع قوائم والآخر يتوقع نصًا.
