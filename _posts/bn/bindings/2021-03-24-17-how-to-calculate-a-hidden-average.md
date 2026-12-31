---
title: 'ডায়নামিক reference line: লক্ষ্যের লুকানো কোয়েরি'
description: স্থির ৫০ লাখ লক্ষ্যের বদলে লাইভ গড় দিন। কোনো উইজেটে না থাকা কোয়েরি বানান, ID ও ফিল্ড নাম টুকে JSON-এ লক্ষ্য খুঁজুন।
lang: bn
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: লক্ষ্যের লুকানো কোয়েরি
icon: target
permalink: "/bn/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1132
end: 1402
moments:
- at: 1132
  label: সিলেকশন অনুসরণ করা লক্ষ্য
- at: 1181
  label: কোন ড্যাশবোর্ড ব্যবহার করবেন
- at: 1232
  label: গড়ের কোয়েরি বানান
- at: 1271
  label: মেজারের নাম যাচাই করুন
- at: 1300
  label: কেন এটি result বাইন্ডিং
- at: 1312
  label: JSON-এ reference line খুঁজুন
questions:
- q: একটি কোয়েরি কোনো উইজেটে নেই। অন্য উইজেট তবু ব্যবহার করতে পারে?
  a: হ্যাঁ। ড্যাশবোর্ডের সঙ্গে চলে, আর result বাইন্ডিং তার রো ব্যবহার করতে পারে।
- q: বাইন্ডিংয়ের জন্য মেজারের সঠিক নাম কীভাবে পাবেন?
  a: কোয়েরির SAQL ভিউ খুলে as-এর পরের alias দেখুন। Amount-এর গড় সাধারণত avg_Amount।
snippets:
- title: লক্ষ্যের পেছনের কোয়েরি
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: reference line ও লেবেল সেট করুন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
স্থির মানের reference line প্রতি ইন্ডাস্ট্রিতে একই কথা বলে। ভালো রেখা এখন যা সিলেক্ট তার গড় দেখায়।

তা হিসাব করা একটি কোয়েরি লাগে:

1. চার্টের একই ডেটাসেটে কোয়েরি বানান। তাহলে ফেসেটিং সিলেকশনের সঙ্গে মিল রাখে।
2. গ্রুপিং ছাড়া amount-এর গড় বাছুন। একটি রো দেয়।
3. SAQL ভিউ খুলে মেজারের নাম টুকুন, যেমন `avg_Amount`।
4. কোয়েরিটি পেজের বাইরে রাখুন।

পেজে না থাকা কোয়েরিতে কেউ ক্লিক করতে পারেন না, তাই বাইন্ডিংকে `.result` ব্যবহার করতে হয়।

তারপর JSON-এ reference line-এর টেক্সট খুঁজুন। চার্ট উইজেটে রেখা যোগ করলে একবার, উইজেটের নিচে আসে। কোয়েরি বানানোর সময় যোগ করলে কোয়েরিতেও। উইজেটের নিচেরটি ইউজার দেখেন।

আজ কোড ছাড়াই ডায়নামিক reference line বানানো যায়।
