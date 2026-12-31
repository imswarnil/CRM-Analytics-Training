---
title: 'الدقة وprecision وrecall: اضبط العتبة الصحيحة'
nav: precision وrecall
description: تصبح الدرجة نعم أو لا فقط بعتبة. اعرف كيف تتغير accuracy وprecision وrecall معها، وأيها يناسب حالة عملك.
lang: ar
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/ar/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: ثلاثة مقاييس نركز عليها
- at: 156
  label: العتبة تحول الدرجة إلى نعم أو لا
- at: 169
  label: مصفوفة الالتباس
- at: 196
  label: 'precision: لا تهدر المال'
- at: 261
  label: 'recall: لا تفوّت فوزًا'
questions:
- q: متى تهتم بـ precision أكثر من recall؟
  a: عندما تكون نعم خاطئة مكلفة، مثل هدية غالية أو زيارة. وعندما تكون نعم فائتة أسوأ، مثل الاحتيال أو عميل على وشك المغادرة، تريد recall عاليًا.
- q: ماذا يحدث لـ precision وrecall عندما ترفع العتبة؟
  a: ينخفض recall أو يبقى نفسه، لأن سجلات أقل تُعلَّم بنعم. وترتفع precision عادة، لأن الأكثر يقينًا فقط تبقى.
- q: لماذا قد تكون دقة 95% نتيجة سيئة؟
  a: إذا غادر 5% من العملاء فقط، فنموذج يقول دائمًا "يبقى" دقته 95% ولا يجد أحدًا. تحقق من recall وprecision على المجموعة النادرة أيضًا.
snippets:
- title: الصيغ
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: قيّم نموذجًا'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: ما مدى جودة نموذجي حقًا؟'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
يعطي النموذج درجة بين 0 و1. لتتصرف تحتاج إلى نعم أو لا، فتختار عتبة. كل ما فوقها نعم.

ثم تعدّ مصفوفة الالتباس أربع حالات: نعم صحيحة، ولا صحيحة، ونعم خاطئة، ولا خاطئة. ومنها تأتي ثلاثة مقاييس.

- **Accuracy** (الدقة) حصة كل الإجابات الصحيحة. في المثال، عتبة 0.56 تعطي نحو 74%.
- **Precision** تسأل كم من إجاباتك بنعم كانت صحيحة. اضبط العتبة عالية جدًا فتكون كل اختياراتك تقريبًا جيدة، لكنك تختار خمس صفقات فقط. يناسب هذا حملة غالية.
- **Recall** يسأل كم من حالات الفوز الحقيقية وجدت. اضبط العتبة منخفضة فتلتقط كلها تقريبًا، ومع ذلك تسقط الصفقات اليائسة.

لا إعداد هو الأفضل للجميع. فريق مبيعات يتقاضى بالعمولة لن يقبل قائمة من خمس صفقات. اسأل أيهما أكثر كلفة، نعم خاطئة أم نعم فائتة، قبل أن تختار.

تجمع F1 وF2 وF0.5 بين precision وrecall في رقم واحد، بأوزان مختلفة.
