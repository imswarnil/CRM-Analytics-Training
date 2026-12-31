---
title: ডেটাফ্লো filter নোড নাকি sfdcDigest ফিল্টার?
description: sfdcDigest নোডের ফিল্টার অন্য ডেটাসেট থেকেও রো সরাতে পারে। filter নোড ব্যবহার করুন, আর default মান ও ফিসক্যাল অফসেট সেট করা শিখুন।
lang: bn
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Filter নোড না digest
icon: funnel
permalink: "/bn/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: একটি filter নোড যোগ করুন
- at: 1410
  label: digest-এ ফিল্টারের ঝুঁকি
- at: 1473
  label: জেনেশুনে সোর্সে ফিল্টার
- at: 1486
  label: অনুপস্থিত ফিল্ড যোগ করুন
- at: 1499
  label: ফিসক্যাল মাস অফসেট সেট করুন
- at: 1521
  label: ডাইমেনশনের default মান
questions:
- q: ডেটাসেটে পৌঁছানোর আগে Salesforce ডেটা কোন কোন স্তরে ফিল্টার করা যায়?
  a: কানেক্টেড অবজেক্টে, যা এটি ব্যবহার করা সবার রো সরায়, বা filter নোডে, যা শুধু ডেটাফ্লোর সেই শাখাকে প্রভাবিত করে।
- q: কোম্পানির ফিসক্যাল বছর অক্টোবরে শুরু। কী বদলাবেন?
  a: ডেটাফ্লোতে তারিখ ফিল্ডে ফিসক্যাল মাস অফসেট ৯ দিন। ডেটাসেটের সব তারিখে একই অফসেট ব্যবহার করুন, না হলে ফিসক্যাল ফিল্টার ভুল ফল দিতে পারে।
- q: রিজিয়ন ধরে গ্রুপ করা বার চার্টে কিছু রো নেই। কারণ কী হতে পারে?
  a: রিজিয়ন null এমন রো। ডাইমেনশনে N/A-এর মতো default মান দিন, যাতে নিজস্ব গ্রুপ হিসেবে দেখা যায়।
snippets:
- title: SAQL-সহ filter নোড
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: Salesforce ডেটা CRM Analytics-এ আনুন'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
sfdcDigest নোডে ফিল্টার শর্তের একটি বাক্স আছে। সাবধান থাকুন। ডেটা সিঙ্কে অনেক ডেটাফ্লো একটি সিঙ্ক করা অবজেক্ট শেয়ার করতে পারে। নিজের ডেটাসেটের জন্য অপরচুনিটি এই বছরে সীমিত করলে, সব বছর লাগা অন্য টিম রো হারাতে পারে এবং কারণ জানবে না।

সহজ নিয়ম:

- **একটি ডেটাসেট** ফিল্টার করতে digest-এর পরে filter নোড যোগ করুন।
- **প্রতিটি ডেটাসেট** থেকে রো বাদ রাখতে সিঙ্ক সেটিংসে কানেক্টেড অবজেক্ট ফিল্টার করুন। জেনেশুনে করুন, আর অন্যদের জানান।

digest নোডেই তবু ফিল্ড সেট করেন:

- **অনুপস্থিত ফিল্ড:** এখানে সিলেক্ট করুন, পরের নোডে যায়।
- **ফিসক্যাল বছর:** তারিখ ফিল্ড খুলে ফিসক্যাল মাস অফসেট দিন। এটি জানুয়ারির পরের মাস সংখ্যা, তাই অক্টোবর হলো ৯।
- **Default মান:** প্রতিটি ডাইমেনশনে "N/A"-এর মতো default দিন। খালি মান গ্রুপ থেকে বাদ পড়তে পারে।
- **Multi-select picklist:** multi-value চিহ্নিত করে separator দিন।
