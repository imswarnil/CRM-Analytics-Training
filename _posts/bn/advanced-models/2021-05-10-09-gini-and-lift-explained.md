---
title: cumulative capture rate, lift ও Gini সহজ ভাষায়
nav: Gini ও lift
description: 'cumulative capture চার্ট পড়ুন: সেরা স্কোরের ডিলে কত জয়, lift কীভাবে হিসাব করবেন, আর Gini coefficient কী তুলনা করে।'
lang: bn
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/bn/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: মডেল মেট্রিক্স খুলুন
- at: 26
  label: capture rate চার্ট পড়ুন
- at: 40
  label: capture rate থেকে lift
- at: 66
  label: ৬০% ডিল থেকে ৮০% জয়
- at: 92
  label: Gini coefficient
questions:
- q: সেরা স্কোরের ১০% লিডে সব জয়ের ২৫%। lift কত?
  a: ২.৫, অর্থাৎ ২৫% ভাগ ১০%। ওই গ্রুপের লিড এলোমেলোভাবে বাছা একটির চেয়ে ২.৫ গুণ বেশি জেতার সম্ভাবনা।
- q: Gini coefficient ০ মানে কী?
  a: মডেল রেকর্ডগুলো কাকতালীয়তার চেয়ে ভালো ক্রমে সাজায় না। ১ মান মানে নিখুঁত ক্রম, যা আসল ডেটায় সাধারণত মানে কোনো কলাম উত্তর ফাঁস করছে।
snippets:
- title: lift ও capture rate
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: আমার মডেল আসলে কতটা ভালো?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: মডেল মূল্যায়ন করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
কয়েকটি স্টোরিই যখন যুক্তিসঙ্গত, সংখ্যাকে বাছতে দিন। স্টোরির ওপরে ডানের মেনু খুলে model metrics বেছে নিন।

প্রথম চার্ট cumulative capture rate। ভাবুন সব ডিল স্কোর অনুযায়ী সাজানো, সেরা আগে। চার্ট দেখায় প্রতিটি ধাপের পর আসল জয়ের কত অংশ পেয়েছেন।

- সেরা ১০% ডিলে ২৫% জয়। ২৫-কে ১০ দিয়ে ভাগ করলে **lift** ২.৫।
- সেরা ৬০%-এ প্রায় ৮০% জয়।

দ্বিতীয় লাইনটি সেলস ম্যানেজারকে বোঝানো সহজ: সবচেয়ে দুর্বল ৪০% ডিল বাদ দিলে প্রায় পাঁচ ভাগের এক ভাগ জয় হারান।

**Gini coefficient** চার্টকে একটি সংখ্যায় রূপ দেয়। এটি মাপে মডেল এলোমেলো ক্রম আর নিখুঁত ক্রমের মাঝে কোথায়। কাজের মডেল ০ ও ১-এর মধ্যে থাকে, বেশি মানে ভালো।

Gini শুধু রেকর্ডের ক্রম বিচার করে। কোন স্কোরকে হ্যাঁ ধরবেন তা বলে না। তার জন্য থ্রেশহোল্ড লাগে।
