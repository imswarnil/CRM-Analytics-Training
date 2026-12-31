---
title: Compare Tables দিয়ে প্রেডিকশনের ভুল হিসাব
nav: ভুলের চার্ট
description: Compare Tables-এ আসল মান থেকে প্রেডিকশন বিয়োগ করে ভুল প্লট করুন। কোন আকৃতি স্বাভাবিক, তবে চওড়া মেঘ কাছ থেকে দেখুন।
lang: bn
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/bn/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: Compare Tables খুলুন
- at: 854
  label: 'ফর্মুলা যোগ করুন: A বিয়োগ B'
- at: 884
  label: প্রেডিকশন কলাম লুকান
- at: 896
  label: শূন্য রেখা পড়ুন
- at: 922
  label: কোন আকৃতি কেন ঠিক
- at: 952
  label: বড় পরিমাণে কাজ বাকি
questions:
- q: residual কী?
  a: আসল মান বিয়োগ প্রেডিক্ট করা মান। ধনাত্মক মানে মডেল কম আন্দাজ করেছে, ঋণাত্মক মানে বেশি।
- q: একটি শহরের প্রায় সব residual ধনাত্মক। কী বোঝায়?
  a: মডেল সেই শহরে প্রতিবার কম আন্দাজ করে, অর্থাৎ কিছু মিস করছে। অনুপস্থিত কলাম খুঁজুন, বা আলাদা মডেল ভাবুন।
snippets:
- title: SAQL-এ প্রতি রেকর্ডের ভুল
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
প্রথম scatter plot দুটি সংখ্যা তুলনা করে। একটি সংখ্যা, ভুল, বিচার করা সহজ।

1. লেন্সে **Compare Tables** খুলুন।
2. প্লাস চিহ্নে ক্লিক করে ফর্মুলা কলাম যোগ করুন।
3. A বিয়োগ B লিখুন, যেখানে A আসল গড় আর B প্রেডিক্ট করাটি। নাম দিন Error।
4. প্রেডিক্ট কলাম লুকান, কারণ চার্টে লাগে না।
5. scatter plot-এ ফিরুন।

এখন শূন্যের সমতল রেখা নিখুঁত প্রেডিকশন। ওপরের বিন্দু প্রেডিক্টের চেয়ে বেশি বিক্রি করেছে, নিচেরগুলো কম।

কোন আকৃতি আশা করুন: বাঁয়ে সরু, ডানে চওড়া। ২০০-র বিক্রিতে ২০-এর ভুল ১০%। ৪০০-র বিক্রিতে একই ১০% হলো ৪০। তাই বড় বিক্রিতে পিসে ভুল বড় হতে পারে।

মেঘ তার চেয়ে অনেক দ্রুত খুললে সমস্যা। উদাহরণে বড় পরিমাণে তা ঘটে, তাই ইউজাররা ভরসা করার আগে মডেলের আরেক দফা দরকার।
