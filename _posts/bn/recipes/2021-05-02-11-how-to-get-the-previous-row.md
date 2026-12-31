---
title: রেসিপিতে lag দিয়ে আগের রো পান
nav: lag দিয়ে আগের রো
description: multiple row formula চালু করে lag দিয়ে আগের রো পড়ুন। অপরচুনিটি ধরে partition ও তারিখে সাজান, না হলে অন্য ডিলের মান পাবেন।
lang: bn
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/bn/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: একই ডিলের স্ন্যাপশট
- at: 605
  label: আগের অ্যামাউন্ট
- at: 646
  label: multiple row formula চালু করুন
- at: 764
  label: অপরচুনিটি ধরে partition
- at: 789
  label: স্ন্যাপশট ডেটে সাজান
- at: 873
  label: স্টেজেও তাই করুন
questions:
- q: রেসিপিতে window function কী?
  a: একই গ্রুপের অন্য রো পড়তে পারে এমন ফর্মুলা, যেমন আগের রো বা running total। aggregate-এর মতো নয়, প্রতিটি রো রাখে।
- q: lag অন্য অপরচুনিটির অ্যামাউন্ট ফেরত দেয়। কী ভুল?
  a: partition নেই বা ভুল ফিল্ডে। অপরচুনিটি ID ধরে partition করুন, যাতে ফর্মুলা দুই ডিল জুড়ে না পড়ে।
snippets:
- title: আগের অ্যামাউন্ট (Multiple row formula চালু)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger: CRM Analytics ডেটা প্ল্যাটফর্মের ভালো অভ্যাস'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
স্যাম্পল ফাইলে কয়েকটি একই অপরচুনিটি কয়েক তারিখে। প্রতি রোতে এক তারিখ আগে অ্যামাউন্ট কত ছিল দেখতে চান।

সাধারণ ফর্মুলা একবারে একটি রো দেখে। অন্য রো পড়তে **Custom Formula** খুলে **Multiple row formula** চালু করুন। তারপর দিন:

- **Formula:** `lag(Amount)`, যা আগের রো পড়ে।
- **Partition by:** অপরচুনিটি। রো আলাদা গ্রুপে থাকে, তাই এক ডিল অন্যটির মান পায় না।
- **Order by:** স্ন্যাপশট ডেট, ascending। ক্রম ছাড়া "আগের"-এর মানে নেই।

আউটপুট টাইপ বেছে ফিল্ডের নাম "Previous Amount" দিয়ে Apply-তে ক্লিক করুন। স্টেজ ফিল্ডেও তাই করুন আর আউটপুট text দিন।

প্রতি ডিলের প্রথম রোর আগে কিছু নেই, তাই null। সেটি শূন্য নয়। টেক্সটে "N/A"-এর মতো default দিতে পারেন।

`lead` অন্য দিকে একইভাবে কাজ করে। `first_value` ও `rank`-এর মতো বাকিগুলো Salesforce window function-এর help পেজে তালিকা করে।
