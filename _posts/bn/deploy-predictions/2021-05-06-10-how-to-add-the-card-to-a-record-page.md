---
title: রেকর্ড পেজে Einstein Predictions কার্ড যোগ
nav: পেজে কার্ড যোগ
description: Lightning রেকর্ড পেজে Einstein Predictions কম্পোনেন্ট বসান, সঠিক প্রেডিকশন বাছুন, সবার আগে ছোট টেস্ট গ্রুপকে দেখান।
lang: bn
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/bn/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: শেষ ইউজার কী দেখবেন
- at: 1945
  label: একটি Daily Sales রেকর্ড খুলুন
- at: 1972
  label: পেজ এডিট করুন
- at: 1997
  label: কম্পোনেন্ট খুঁজুন
- at: 2010
  label: প্রেডিকশন বাছুন
- at: 2025
  label: স্কোর সঙ্গে সঙ্গে দেখা যায়
- at: 2078
  label: আগে কিছু ইউজারকে দেখান
questions:
- q: Einstein Predictions কম্পোনেন্ট যোগ করলেন কিন্তু আপনার প্রেডিকশন নেই। কী দেখবেন?
  a: পেজের অবজেক্টেই প্রেডিকশন ডিপ্লয় করা থাকতে হবে। অবজেক্টহীন ডিপ্লয় করা প্রেডিকশন সেখানে আসে না। Model Manager-এ enabled কি না-ও দেখুন।
- q: রোলআউটের আগে দশ ইউজারে প্রেডিকশন কীভাবে পরীক্ষা করবেন?
  a: Lightning পেজে component visibility সেট করুন, যেমন কাস্টম পারমিশন বা প্রোফাইল দিয়ে। বাকিরা কার্ডহীন পেজ দেখেন।
links:
- title: 'Trailhead: ফল প্রেডিক্ট ও উন্নত করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
প্রেডিকশন ডিপ্লয় হয়েছে, কিন্তু ইউজাররা এখনো দেখেন না। অ্যাডমিন পেজে যোগ করেন।

1. যেকোনো Daily Sales রেকর্ড খুলুন। তালিকা খালি হলে recently viewed থেকে all records ভিউতে যান।
2. গিয়ার আইকনে ক্লিক করে **Edit Page** বাছুন।
3. **Einstein Predictions** পেজে টেনে আনুন।
4. ডানের প্রপার্টিতে প্রেডিকশন বাছুন। নাম দেখে নিন, কারণ কয়েকটি একরকম দেখাতে পারে।
5. সেভ করুন, আর Salesforce চাইলে পেজ activate করুন।

কার্ড সঙ্গে সঙ্গে স্কোর, কারণ ও পরামর্শ দেখায়। পেজ খোলার সময় হিসাব করে। এটি জমা ফিল্ডের মতো নয়, যা অন্যভাবে পূরণ হয়।

মডেল প্রস্তুত কি না নিশ্চিত নন? কম্পোনেন্টের visibility সেটিংস দিয়ে কয়েকজনকে দেখান। একে প্রায়ই dark launch বলে। আপনি ফিডব্যাক নেন ও accuracy দেখেন, আর ভরসা না করা সংখ্যার জন্য কেউ কাজ বদলান না।
