---
title: احسب خطأ التنبؤ بـ Compare Tables
nav: ارسم الخطأ
description: اطرح التنبؤ من القيمة الحقيقية في Compare Tables وارسم الخطأ. الشكل المخروطي طبيعي، لكن السحابة العريضة تحتاج نظرة أدق.
lang: ar
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/ar/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: افتح Compare Tables
- at: 854
  label: 'أضف صيغة: A ناقص B'
- at: 884
  label: أخفِ عمود التنبؤ
- at: 896
  label: اقرأ خط الصفر
- at: 922
  label: لماذا المخروط مقبول
- at: 952
  label: الكميات الكبيرة تحتاج عملًا
questions:
- q: ما هو الباقي (residual)؟
  a: القيمة الحقيقية ناقص المتنبأ بها. الباقي الموجب يعني أن النموذج خمّن أقل من اللازم، والسالب أنه خمّن أكثر.
- q: كل البواقي تقريبًا لمدينة واحدة موجبة. ماذا يخبرك ذلك؟
  a: يخمّن النموذج أقل من اللازم لتلك المدينة كل مرة، فيفوته شيء عنها. ابحث عن عمود ناقص، أو فكّر في نموذج منفصل.
snippets:
- title: الخطأ لكل سجل في SAQL
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
يقارن مخطط التبعثر الأول رقمين. الحكم على رقم واحد أسهل، وهو الخطأ.

1. في العدسة، افتح **Compare Tables**.
2. اضغط علامة الزائد وأضف عمود صيغة.
3. أدخل A ناقص B، حيث A المتوسط الحقيقي وB المتنبأ به. سمِّه Error.
4. أخفِ عمود التنبؤ، لأن المخطط لا يحتاجه.
5. ارجع إلى مخطط التبعثر.

صار الخط المستوي عند الصفر تنبؤًا مثاليًا. النقاط فوقه باعت أكثر من المتنبأ، والنقاط تحته أقل.

توقع مخروطًا: ضيقًا على اليسار وأعرض على اليمين. خطأ 20 على بيع 200 هو 10%. و10% نفسها على بيع 400 هي 40. فقد يكون للمبيعات الأكبر أخطاء أكبر بالقطع.

يصبح مشكلة عندما تنفتح السحابة أسرع من ذلك بكثير. في المثال يحدث هذا مع الكميات الكبيرة، فيحتاج النموذج إلى جولة أخرى قبل أن يعتمد عليه المستخدمون.
