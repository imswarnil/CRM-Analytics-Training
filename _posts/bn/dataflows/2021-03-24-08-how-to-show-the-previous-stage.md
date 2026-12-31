---
title: আগের স্টেজ ও অ্যামাউন্ট পরিবর্তন দেখান
description: 'তিনটি computeRelative ফিল্ড বানান: আগের স্টেজ, বাড়া বা কমার অবস্থা, আর অ্যামাউন্টের শতাংশ পরিবর্তন। তারপর register করে চালান।'
lang: bn
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: আগের স্টেজ ও পরিবর্তন
icon: trending-up
permalink: "/bn/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: source field থেকে আগের স্টেজ
- at: 1587
  label: SAQL দিয়ে বাড়া, কমা বা অপরিবর্তিত
- at: 1613
  label: টেক্সটে তীর আইকন যোগ করুন
- at: 1662
  label: অ্যামাউন্টের শতাংশ পরিবর্তন
- at: 1715
  label: ডেটাসেট register করে চালান
questions:
- q: computeRelative-এ কখন source field আর কখন SAQL expression?
  a: অন্য রো থেকে একটি মান কপি করতে source field। তুলনা বা হিসাবে SAQL expression, যেমন current(Amount) বিয়োগ previous(Amount)।
- q: আগের রো থেকে শতাংশ পরিবর্তন কীভাবে লিখবেন?
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100। প্রথম রোর আগের অ্যামাউন্ট নেই, তাই default দিন।"
snippets:
- title: অবস্থা ও শতাংশ পরিবর্তন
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
computeRelative নোডের প্রতিটি ফিল্ড দুই ধরনের একটি।

**Source field।** মান যেমন আছে কপি করেন। আগের স্টেজে স্টেজ ফিল্ড বাছুন, offset previous দিন, default "N/A"।

**SAQL expression।** তুলনা বা হিসাব করেন। প্রতিটি ফিল্ড `current()` বা `previous()`-এ মুড়ুন।

- অবস্থা ফিল্ড একটি `case`: আগের চেয়ে বেশি মানে up, কম মানে down, বাকি সব no change। টেক্সটে তীর অক্ষরও পেস্ট করা যায়।
- শতাংশ ফিল্ড পার্থক্য নিয়ে পুরোনো অ্যামাউন্ট দিয়ে ভাগ করে ১০০ দিয়ে গুণ করে। টাইপ Numeric দিন আর কত দশমিক চান বাছুন।

প্রতিটি ডিলের প্রথম স্ন্যাপশটে আগের অ্যামাউন্ট নেই, তাই default দিন। শূন্য চার্টে ব্যবহার সহজ, তবে তা "no change"-এর মতোও দেখায়।

একটি register নোডে শেষ করুন, তারপর আপডেট করে চালান আর হাতে কয়েকটি রো যাচাই করুন।
