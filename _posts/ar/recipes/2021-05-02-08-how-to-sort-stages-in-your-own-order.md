---
title: رتّب المراحل بترتيبك الخاص بوصفة
nav: ترتيب مخصص
description: ترتب المخططات أسماء المراحل أبجديًا. ضع رقمًا أمام كل مرحلة بصيغة case، فتتبع المخططات القمعية عملية البيع لديك.
lang: ar
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/ar/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: لماذا الأبجدية خاطئة للمراحل
- at: 1465
  label: افتح صيغة مخصصة
- at: 1479
  label: اكتب سطرًا لكل مرحلة
- at: 1529
  label: else تلتقط المراحل الأخرى
- at: 1569
  label: تحقق من العمود الجديد
questions:
- q: كيف تعرض مراحل المبيعات بترتيب العملية على مخطط؟
  a: أنشئ حقلًا في الوصفة يضع رقمًا قبل اسم كل مرحلة، ثم جمّع ورتّب حسب ذلك الحقل.
- q: لماذا تكتب 01 لا 1 أمام اسم المرحلة؟
  a: الحقل نص، فيُرتب حرفًا حرفًا. مع عشر قيم أو أكثر، تأتي "10" قبل "2". رقمان يتجنبان ذلك.
snippets:
- title: المراحل مع رقم في المقدمة
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
يجب أن يسير القمع من أول مرحلة إلى آخرها. المخطط لا يعرف عملية البيع لديك، فيرتب حسب الحرف أو الحجم.

الحل حقل نصي جديد بالموضع أمام الاسم: "01 - Prospecting" و"02 - Qualification" وهكذا. ترتيب ذلك الحقل أبجديًا يعطي الترتيب الصحيح في كل مكان.

1. حدد عمود المرحلة وافتح **Custom Formula**.
2. اكتب `case` فيها `when` واحدة لكل مرحلة. استخدم اسم API للحقل، `StageName`، لا تسميته.
3. أضف `else` لكل ما لم تسرده.
4. اضبط نوع الناتج على نص، وسمِّ الحقل واضغط Apply.

انسخ أسماء المراحل من Salesforce Setup. حرف مختلف واحد يرسل الصفوف إلى `else`.

نقطة الضعف هي الصيانة. إذا أضاف أحد مرحلة السنة القادمة، تقع في "Other" حتى تعدّل الوصفة. ضع تسمية واضحة هناك، مثل "99 - Not mapped"، لتسهل رؤية الثغرة.
