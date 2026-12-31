---
title: اعرض المرحلة السابقة وتغير المبلغ
description: 'ابنِ ثلاثة حقول computeRelative: المرحلة السابقة، وحالة صعود أو هبوط، ونسبة تغير المبلغ. ثم سجّل المجموعة وشغّلها.'
lang: ar
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: المرحلة السابقة والتغير
icon: trending-up
permalink: "/ar/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: المرحلة السابقة من حقل مصدر
- at: 1587
  label: صعود أو هبوط أو دون تغيير بـ SAQL
- at: 1613
  label: أضف أيقونة سهم إلى النص
- at: 1662
  label: نسبة تغير المبلغ
- at: 1715
  label: سجّل المجموعة وشغّل
questions:
- q: متى تستخدم حقل مصدر ومتى تعبير SAQL في computeRelative؟
  a: استخدم حقل مصدر لنسخ قيمة واحدة من صف آخر. واستخدم تعبير SAQL عندما تقارن أو تحسب، مثل current(Amount) ناقص previous(Amount).
- q: كيف تكتب نسبة التغير عن الصف السابق؟
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. اضبط قيمة افتراضية للصف الأول الذي لا مبلغ سابق له."
snippets:
- title: الحالة ونسبة التغير
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
كل حقل في عقدة computeRelative أحد نوعين.

**حقل مصدر (Source field).** تنسخ قيمة كما هي. للمرحلة السابقة، اختر حقل المرحلة، واضبط الإزاحة على previous، واستخدم "N/A" قيمة افتراضية.

**تعبير SAQL.** تقارن أو تحسب. ضع كل حقل داخل `current()` أو `previous()`.

- حقل الحالة عبارة `case`: أكثر من السابق صعود، وأقل منه هبوط، وأي شيء آخر دون تغيير. يمكنك حتى لصق رمز سهم في النص.
- حقل النسبة يأخذ الفرق، ويقسمه على المبلغ القديم ويضرب في 100. اضبط النوع على Numeric واختر عدد المنازل العشرية التي تريدها.

اللقطة الأولى لكل صفقة ليس لها مبلغ سابق، فاضبط قيمة افتراضية. الصفر سهل الاستخدام في المخططات، لكنه يبدو أيضًا كـ "دون تغيير".

أنهِ بعقدة register، ثم حدّث وشغّل وتحقق من بضعة صفوف يدويًا.
