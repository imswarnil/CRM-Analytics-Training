---
title: 'toArray: বাইন্ডিংয়ে মেজার বা ফিল্টার বানান'
description: toArray দিয়ে আলাদা মান এক তালিকায় রাখুন, যেমন মেজারের ফাংশন ও ফিল্ড, বা পূর্ণ ফিল্টারের ফিল্ড নাম ও মান।
lang: bn
section: bindings
number: 13
slug: how-toarray-builds-a-measure
nav: toArray দিয়ে তালিকা
icon: list-plus
permalink: "/bn/bindings/how-toarray-builds-a-measure/"
video: cTMxqvR6Txc
start: 1325.0
end: 1460.6
moments:
- at: 1325
  label: toggle থেকে sum বা count
- at: 1345
  label: দুই অংশ থেকে মেজার
- at: 1358
  label: এক বাইন্ডিংয়ে পূর্ণ ফিল্টার
- at: 1408
  label: ধাপে ধাপে ফল পড়ুন
questions:
- q: বাইন্ডিংয়ে toArray কী করে?
  a: একক মানকে তালিকা, আর তালিকাকে তালিকার তালিকা করে। cell একটি মান দিলে কিন্তু কোয়েরি প্রপার্টি তালিকা চাইলে লাগে।
- q: compact কোয়েরিতে মেজার কীভাবে রাখা হয়?
  a: ফাংশন ও ফিল্ডের ছোট তালিকা হিসেবে, যেমন sum ও Amount। সব মেজার মিলে এই তালিকাগুলোর তালিকা।
snippets:
- title: toggle থেকে ফাংশন, ফিল্ড স্থির
  lang: json
  code: |
    "measures": [
      "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
    ]
- title: toArray যা ফেরত দেয়
  lang: js
  code: |
    toArray("sum", "Amount")
    // ["sum", "Amount"]
---
compact কোয়েরিতে মেজার দুই অংশের ছোট তালিকা: ফাংশন ও ফিল্ড। toggle হয়তো শুধু ফাংশন দেয়, যেমন "sum" বা "count"। `toArray` অনুপস্থিত অংশটি পাশে বসায়।

অনুশীলন ড্যাশবোর্ড ফিল্টারেও একই কৌশল ব্যবহার করে। প্রথম আইটেম ফিল্ডের নাম, স্থির টেক্সটে লেখা। দ্বিতীয়টি সিলেক্ট করা মান, যা তালিকা হতে হয়, তাই প্রথমটির ভেতরে একটি `toArray`।

এমন বাইন্ডিং পড়তে সবচেয়ে ভেতরের ব্র্যাকেট থেকে শুরু করুন:

1. `cell` কী ফেরত দেয়?
2. প্রথম `toArray`-র পর তালিকা কেমন?
3. চূড়ান্ত আকার যে JSON বদলাচ্ছেন তার সঙ্গে মেলে?

প্রায়ই সহজ উপায় আছে। কাস্টম কোয়েরির মানে আগেই ফাংশন ও ফিল্ড জোড়া হিসেবে থাকলে `asObject`-সহ একটি `cell` যথেষ্ট। পরের মানুষ পড়তে পারেন এমন ভার্সন বাছুন।
