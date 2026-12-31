---
title: ডেটাফ্লো filter নোড নাকি sfdcDigest ফিল্টার?
description: sfdcDigest নোডের ফিল্টার অন্য ডেটাসেট থেকেও রো সরাতে পারে। কখন filter নোড ব্যবহার করবেন আর কখন সোর্স অবজেক্ট ফিল্টার করবেন, দেখুন।
lang: bn
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Filter নোড না digest
icon: funnel
permalink: "/bn/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: একটি filter নোড যোগ করুন
- at: 1410
  label: digest-এ ফিল্টারের ঝুঁকি
- at: 1473
  label: জেনেশুনে সোর্সে ফিল্টার
questions:
- q: ডেটাসেটে পৌঁছানোর আগে Salesforce ডেটা কোন কোন স্তরে ফিল্টার করা যায়?
  a: কানেক্টেড অবজেক্টে, যা এটি ব্যবহার করা সবার রো সরায়, বা filter নোডে, যা শুধু ডেটাফ্লোর সেই শাখাকে প্রভাবিত করে।
- q: sfdcDigest নোডের ফিল্টার অন্য টিমকে কেন অবাক করতে পারে?
  a: ডেটা সিঙ্ক একটি সিঙ্ক করা অবজেক্ট অনেক ডেটাফ্লোকে দিতে পারে। সেখানে বসানো ফিল্টার এমন রো সরাতে পারে যা অন্য ডেটাসেটের দরকার।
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
