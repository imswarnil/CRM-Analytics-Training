---
title: ডেটাফ্লোতে default মান ও ফিসক্যাল মাস অফসেট
description: sfdcDigest নোডে অনুপস্থিত ফিল্ড সিলেক্ট করুন, তারিখে ফিসক্যাল মাস অফসেট সেট করুন, আর খালি ডাইমেনশন মানের জায়গায় N/A-এর মতো default দিন।
lang: bn
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Default ও ফিসক্যাল অফসেট
icon: calendar-cog
permalink: "/bn/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: অনুপস্থিত ফিল্ড যোগ করুন
- at: 1499
  label: ফিসক্যাল মাস অফসেট সেট করুন
- at: 1521
  label: ডাইমেনশনের default মান
- at: 1542
  label: Multi-value ফিল্ড
questions:
- q: কোম্পানির ফিসক্যাল বছর অক্টোবরে শুরু। কী বদলাবেন?
  a: ডেটাফ্লোতে তারিখ ফিল্ডে ফিসক্যাল মাস অফসেট ৯ দিন। ডেটাসেটের সব তারিখে একই অফসেট ব্যবহার করুন, না হলে ফিসক্যাল ফিল্টার ভুল ফল দিতে পারে।
- q: রিজিয়ন ধরে গ্রুপ করা বার চার্টে কিছু রো নেই। কারণ কী হতে পারে?
  a: রিজিয়ন null এমন রো। ডাইমেনশনে N/A-এর মতো default মান দিন, যাতে নিজস্ব গ্রুপ হিসেবে দেখা যায়।
links:
- title: 'Trailhead: Salesforce ডেটা CRM Analytics-এ আনুন'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Salesforce থেকে যেসব ফিল্ড পড়েন তা sfdcDigest নোডেই সেট করেন। বদলাতে নোডে ক্লিক করুন।

- **অনুপস্থিত ফিল্ড:** ফিল্ড তালিকা খুলে ফিল্ডটি সিলেক্ট করুন, তা পরের নোডগুলোতে চলে যায়।
- **ফিসক্যাল বছর:** তারিখ ফিল্ড খুলে ফিসক্যাল মাস অফসেট দিন। এটি জানুয়ারির পরের মাস সংখ্যা, তাই অক্টোবর হলো ৯।
- **Default মান:** প্রতিটি ডাইমেনশনে "N/A"-এর মতো default দিন। খালি মান আপনার গ্রুপ নষ্ট করতে পারে, আর বার চার্ট হয়তো দেখাবেই না যে সেগুলো আছে।
- **Multi-value ফিল্ড:** multi-value চিহ্নিত করে separator দিন।

digest নোডের বদল তার নিচের প্রতিটি নোডে পৌঁছায়। ডেটাফ্লো আপডেট করে চালান, তারপর ডেটাসেটে নতুন মান যাচাই করুন।
