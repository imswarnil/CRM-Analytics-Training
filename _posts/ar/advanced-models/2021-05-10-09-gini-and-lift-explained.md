---
title: شرح معدل الالتقاط التراكمي والرفع (lift) وGini
nav: Gini والرفع
description: 'اقرأ مخطط الالتقاط التراكمي: كم فوزًا في أفضل الصفقات درجةً، وكيف تحسب الرفع، وما يقارنه معامل Gini.'
lang: ar
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/ar/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: افتح مقاييس النموذج
- at: 26
  label: اقرأ مخطط معدل الالتقاط
- at: 40
  label: من معدل الالتقاط إلى الرفع
- at: 66
  label: 80% من الفوز من 60% من الصفقات
- at: 92
  label: معامل Gini
questions:
- q: أعلى 10% من العملاء المحتملين المقيَّمين تحمل 25% من كل الفوز. ما الرفع؟
  a: 2.5، وهي 25% مقسومة على 10%. العميل من تلك المجموعة أرجح للفوز بـ 2.5 مرة من واحد يُختار عشوائيًا.
- q: ماذا يعني معامل Gini بقيمة 0؟
  a: يرتب النموذج السجلات بشكل ليس أفضل من الصدفة. والقيمة 1 ترتيب مثالي، ويعني في البيانات الحقيقية عادة أن عمودًا يكشف الجواب.
snippets:
- title: الرفع ومعدل الالتقاط
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: ما مدى جودة نموذجي حقًا؟'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: قيّم نموذجًا'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
عندما تكون عدة قصص منطقية، دع الأرقام تختار. افتح القائمة أعلى يمين القصة واختر مقاييس النموذج.

المخطط الأول هو معدل الالتقاط التراكمي. تخيل كل الصفقات مرتبة حسب الدرجة، الأفضل أولًا. يعرض المخطط ما حصة حالات الفوز الحقيقية التي وجدتها بعد كل خطوة.

- أفضل 10% من الصفقات تحمل 25% من الفوز. اقسم 25 على 10 تحصل على **رفع** 2.5.
- أفضل 60% تحمل قرابة 80% من الفوز.

السطر الثاني يسهل شرحه لمدير مبيعات: تخطَّ أضعف 40% من الصفقات فتخسر نحو خمس الفوز.

يحول **معامل Gini** المخطط إلى رقم واحد. يقيس موقع النموذج بين الترتيب العشوائي والترتيب المثالي. يقع النموذج المفيد بين 0 و1، والأعلى أفضل.

لا يحكم Gini إلا على ترتيب السجلات. لا يقول أي درجة تُعدّ نعم. لذلك تحتاج إلى عتبة.
