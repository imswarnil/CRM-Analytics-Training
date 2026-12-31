---
title: اربط المقياس وترتيب الفرز لمخطط
description: يحفظ الاستعلام المخصص المقياس في عمودين، الدالة والحقل. اربط الاثنين بـ row، ثم اربط اسم الفرز كنص، فيتغير المخطط كله.
lang: ar
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: المقياس والفرز
icon: arrow-down-narrow-wide
permalink: "/ar/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: المقياس لا يزال ثابتًا
- at: 1208
  label: استخدم row للمقياس
- at: 1252
  label: الدالة والحقل
- at: 1310
  label: selection وobject ونسخ
- at: 1353
  label: اربط الفرز كنص
- at: 1469
  label: اختبر التبديل كاملًا
questions:
- q: لماذا يعمل row للمقاييس لا للتصفية؟
  a: خاصية measures قائمة من القوائم، وrow يُرجع ذلك بالضبط. أما التصفية فتريد قائمة بسيطة واحدة.
- q: بعد ربط المقياس، يفشل المخطط لخيار واحد فقط. أين تنظر؟
  a: انظر إلى الفرز. قد لا يزال يسمي مقياس الخيار الآخر، الذي ليس في الاستعلام الآن.
snippets:
- title: يحتاج المقياس إلى دالة وحقل
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: يحتاج الفرز إلى اسم واحد
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: تفاعلات المقياس
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
لا يزال جزآن من المخطط ثابتين: المقياس والفرز.

**المقياس.** يخزّن الاستعلام المخصص المقياس في عمودين، الدالة والحقل. تحتاج إلى كليهما، فاختر **row**، ثم عمود الدالة وبعده عمود الحقل. الترتيب مهم، لأن الاستعلام يتوقع الدالة أولًا. النتيجة قائمة من القوائم، وهذا ما تحمله `measures`. اختر selection وobject، وانسخ، واستبدل القيمة كلها، بأقواسها.

**الفرز.** هنا تستبدل اسمًا فقط داخل علامات اقتباس موجودة، مثل `sum_Amount`. تكفي قيمة واحدة كنص: `cell`، الصف 0، العمود `sort_by`، كـ string. اترك الأقواس وعلامات الاقتباس كما هي.

يبين هذا القاعدة الرئيسية للربط مرة أخرى. انظر إلى ما تستبدله، واختر الدالة التي تُرجع الشكل نفسه.

بعد الحفظ، تغيّر ضغطة واحدة التجميع والمقياس والترتيب. يمكن للنمط نفسه التبديل بين أفضل خمسة وأسوأ خمسة، أو تغيير أعمدة جدول.
