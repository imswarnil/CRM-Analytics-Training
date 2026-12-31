---
title: 'SAQL কোয়েরির গঠন: load, group, foreach, limit'
description: 'SAQL কোয়েরি লাইন ধরে পড়ুন: ডেটাসেট load, আগেভাগে filter, group, foreach দিয়ে কলাম, তারপর সর্ট, স্কিপ ও রো লিমিট।'
lang: bn
section: saql
number: 2
slug: how-to-read-a-query
nav: কোয়েরি পড়ুন
icon: list-ordered
permalink: "/bn/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157.3
end: 337.1
moments:
- at: 157
  label: SAQL কী কাজে লাগে
- at: 181
  label: 'load: ডেটাসেট বাছুন'
- at: 211
  label: 'group: অনেক রো থেকে অল্প'
- at: 225
  label: 'foreach: প্রতি গ্রুপে একটি লাইন'
- at: 240
  label: আগে না পরে ফিল্টার
- at: 267
  label: 'offset: রো বাদ দিন'
- at: 311
  label: কোয়েরি কোথায় পাবেন
questions:
- q: foreach স্টেটমেন্ট কী করে?
  a: ফলাফলের কলাম ঠিক করে। প্রতিটি রো বা গ্রুপের জন্য আপনার দেওয়া ফিল্ডগুলো তৈরি করে, as-এর পরে নামসহ। এই ধাপকে projection বলে।
- q: foreach-এর আগে ও পরের ফিল্টারের পার্থক্য কী?
  a: foreach-এর আগে এটি হিসাবের আগেই ডেটাসেটের রো সরায়, যা দ্রুতও। foreach-এর পরে এটি তৈরি রো সরায় এবং যোগফলের মতো ক্যালকুলেটেড কলাম ব্যবহার করতে পারে।
- q: limit স্টেটমেন্ট ছাড়া SAQL কোয়েরি কত রো ফেরত দেয়?
  a: সর্বোচ্চ ১০,০০০। ডিজাইনারে বানানো কোয়েরির টেক্সটে সাধারণত ২,০০০-এর লিমিট থাকে।
snippets:
- title: সব সাধারণ অংশ ক্রম অনুযায়ী
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'SAQL গাইড: প্রথম কোয়েরি লিখুন'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL কোয়েরি ওপর থেকে নিচে পড়ুন। প্রতিটি লাইন একগুচ্ছ রো নেয়, বদলায় ও একটি নাম দেয়। নামটি প্রায়ই প্রতিটি লাইনে `q`, তবে যেকোনো কিছু হতে পারে।

1. **load** ডেটাসেট খোলে।
2. **filter** দরকারি রো রাখে। এটি আগেভাগে করুন, কারণ কম রো মানে পরের প্রতিটি ধাপ দ্রুত।
3. **group** রোগুলো একত্র করে, যেমন প্রতি ডিভিশনে একটি গ্রুপ।
4. **foreach** আউটপুট বানায়: প্রতি গ্রুপে একটি রো, আপনার নাম দেওয়া কলামসহ।
5. **order** সর্ট করে।
6. **offset** রো বাদ দেয়। খুব কমই লাগে, তবে "শীর্ষ দশের পরের সবকিছু"-র জন্য কাজের।
7. **limit** কিছু সংখ্যক রোর পর থামে।

`foreach`-এর পরেও ফিল্টার আসতে পারে। তখন তৈরি ফলাফলের ওপর কাজ করে, যেমন শুধু দশ লাখের ওপরের ডিভিশন।

নিজের অর্গে দেখতে যেকোনো চার্ট বানিয়ে লেন্সকে SAQL মোডে নিন। চার্টে একটি জিনিস বদলান আর দেখুন কোন লাইন বদলাল।
