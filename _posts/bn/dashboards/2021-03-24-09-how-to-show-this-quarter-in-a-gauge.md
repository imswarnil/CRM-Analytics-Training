---
title: gauge চার্টে চলতি কোয়ার্টারের অ্যামাউন্ট
nav: চলতি কোয়ার্টার gauge
description: relative date দিয়ে একটি কোয়েরি চলতি কোয়ার্টারে ফিল্টার করুন, মোট gauge-এ দেখান, আর কোয়েরি এডিটে খোলার তিন উপায় শিখুন।
lang: bn
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/bn/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: চলতি কোয়ার্টারের মোট
- at: 1435
  label: গ্রুপ ছাড়া amount-এর যোগফল
- at: 1447
  label: তারিখ ফিল্টারের অপশন
- at: 1476
  label: চলতি কোয়ার্টার বাছুন
- at: 1489
  label: কোয়েরি এডিটের তিন উপায়
- at: 1520
  label: gauge-এ বদলান
questions:
- q: absolute ও relative তারিখ ফিল্টারের পার্থক্য কী?
  a: absolute ফিল্টারের তারিখ স্থির, হাতে বদলাতে হয়। current quarter-এর মতো relative ফিল্টার ক্যালেন্ডারের সঙ্গে এগোয়।
- q: সাধারণ সংখ্যার চেয়ে gauge কখন ভালো?
  a: তুলনার লক্ষ্য বা রেঞ্জ থাকলে। না থাকলে number উইজেট কম জায়গায় একই কথা বলে।
snippets:
- title: চলতি কোয়ার্টারের মোট অ্যামাউন্ট
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
ম্যানেজাররা প্রায়ই আগে একটি সংখ্যা চান: এই কোয়ার্টারে কত?

1. চার্ট উইজেট যোগ করে কোয়েরি খুলুন। নাম দিন "Current quarter amount"।
2. amount-এর যোগফল নিন আর গ্রুপ সরান, যাতে একটি মোট থাকে।
3. ক্লোজ ডেটে ফিল্টার দিয়ে তালিকা থেকে **current quarter** বাছুন।
4. Done চাপুন।

তারিখ ফিল্টার কয়েক রকম। প্রস্তুত সময়কাল ও relative তারিখ ক্যালেন্ডারের সঙ্গে চলে। absolute তারিখ যেখানে আছে সেখানেই থাকে।

মোট দেখাতে একটি বার দুর্বল উপায়। কোয়েরি আবার খুলে সাজেস্ট করা চার্ট দেখে gauge বাছুন। শিরোনাম ও গাঢ় থিম যোগ করুন।

কোয়েরিতে ফেরার তিনটি পথ: উইজেটে ডাবল-ক্লিক, তার edit অপশন, বা ক্যানভাসের তালিকায় কোয়েরি খোঁজা।

ফল খালি হলে ফিল্টারের আগের ডেটা দেখুন। প্র্যাকটিস ডেটাসেট প্রায়ই কয়েক বছরের পুরোনো, চলতি কোয়ার্টারে কোনো ডিল নেই।
