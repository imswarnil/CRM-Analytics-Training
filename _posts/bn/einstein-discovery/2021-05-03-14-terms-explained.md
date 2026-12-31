---
title: 'Einstein Discovery-র শব্দ: ছোট শব্দকোষ'
nav: শব্দকোষ
description: binning, feature, outlier, strong indicator, collinearity, data leakage, segment ও terminal state-এর সহজ মানে।
lang: bn
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/bn/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: ডেটা প্রস্তুতির শব্দ
- at: 1840
  label: ইনপুট, ক্যাটাগরি ও feature
- at: 1910
  label: binning ও grain
- at: 1943
  label: outlier ও strong indicator
- at: 1978
  label: collinearity ও leakage
- at: 2020
  label: প্রেডিকশনের শব্দ
questions:
- q: one-hot encoding কী, Einstein Discovery-র জন্য কি করতে হয়?
  a: টেক্সট কলামের প্রতিটি মানকে নিজের হ্যাঁ-না কলাম করে, যাতে মডেল ব্যবহার করতে পারে। Einstein Discovery আপনার হয়ে করে।
- q: মডেল বানানোর আগে outlier কীভাবে সামলাবেন?
  a: আগে দেখুন ভুল না আসল। ১০ লাখের নিচের ডিলের মধ্যে ২ কোটির তিনটি ডিল গড় টানতে পারে, তাই ফিল্টার করে বাদ দিতে বা আলাদা মডেল দিতে পারেন।
- q: মডেল ডিপ্লয়ে field mapping কী?
  a: মডেলের প্রতিটি ইনপুট Salesforce ফিল্ডে যুক্ত করেন। ইনপুট না থাকলে বা ভুল ফিল্ডে ম্যাপ হলে স্কোর কম নিখুঁত হয়।
links:
- title: 'Trailhead: Einstein Discovery চিনুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**ডেটা প্রস্তুতি**
- **Derived field:** আপনার বানানো, যেমন সময়কাল বা flag।
- **Grain:** একটি রো যা বোঝায়।

**তৈরি করা**
- **Input ও output:** প্রভাব থাকতে পারে এমন ফিল্ড, আর যে ফল বদলাতে চান।
- **Categorical variable:** টেক্সট কলাম, CRM Analytics-এ ডাইমেনশন।
- **Feature:** মডেলের একটি ইনপুট। টেক্সট কলামে প্রতিটি মান, যেমন একটি রিজিয়ন, নিজের feature।
- **Binning:** সংখ্যাকে রেঞ্জে ভাগ করা।
- **Outlier:** বাকিদের থেকে অনেক দূরের মান।
- **Strong indicator:** প্রায় উত্তর ফাঁস করা ফিল্ড।
- **Collinearity:** দুটি ইনপুট প্রায় একই বলে, যেমন জেলা ও পোস্টাল কোড।
- **Data leakage:** ইনপুটে ঘটনার পরের তথ্য।

**ব্যবহার**
- **Segment:** নিজস্ব মডেলওয়ালা রেকর্ডের দল।
- **Terminal state:** যেখানে আসল ফল জানা, যেমন ক্লোজড ডিল।

মানুষ প্রায়ই দ্বিতীয় দলের শেষ দুটি গুলিয়ে ফেলেন। collinearity কারণ আলাদা করা কঠিন করে। leakage নতুন রেকর্ডে পুরো মডেল ভুল করে।
