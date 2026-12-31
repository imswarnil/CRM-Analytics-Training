---
title: SAQL-এ offset ও union দিয়ে Top 10 ও Other
description: সবচেয়ে বড় দশটি অ্যাকাউন্ট দেখান, বাকি সবাইকে Other নামের এক বারে রাখুন। প্রথম অংশে limit, বাকিতে offset, জোড়ায় union।
lang: bn
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Top 10 ও Other
icon: trophy
permalink: "/bn/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'প্রশ্ন: শীর্ষ দশ ও বাকি'
- at: 743
  label: 'প্রথম অংশ: limit 10'
- at: 768
  label: ডেটাসেট একবারই load করুন
- at: 809
  label: 'দ্বিতীয় অংশ: offset 10'
- at: 862
  label: বাকিদের Other-এ রাখুন
- at: 911
  label: দুটো জুড়ে চার্ট আঁকুন
questions:
- q: order, offset ও limit কোন ক্রমে আসে?
  a: আগে order, তারপর offset, তারপর limit। সর্ট ক্রম ছাড়া offset-এর মানে নেই, কারণ বাদ পড়া রো যেকোনোটি হতে পারে।
- q: '"Other" ছাড়া Top 10 চার্ট কখনো বিভ্রান্তিকর কেন?'
  a: কতটা বাদ পড়ছে ইউজার দেখতে পান না। দশটি অ্যাকাউন্ট ব্যবসার বেশিরভাগও হতে পারে, বা সামান্য অংশ।
- q: group by all কী করে?
  a: সব রো একটি গ্রুপে রাখে, তাই অ্যাগ্রিগেটগুলো মোটের জন্য একটিমাত্র রো ফেরত দেয়।
snippets:
- title: সবচেয়ে বড় দশটি অ্যাকাউন্ট ও Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'SAQL গাইড: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
top ten চার্ট ব্যবসার বাকিটা লুকায়। আরেকটি বার, "Other", দেখায় সেই বাকিটা কত বড়।

1. ডেটাসেট একবার load করে stream-এর নিজস্ব নাম দিন।
2. **প্রথম অংশ।** অ্যাকাউন্ট ধরে গ্রুপ করুন, amount যোগ করুন, বড় থেকে ছোট সর্ট করে `limit` দিয়ে দশটি রো নিন।
3. **দ্বিতীয় অংশ।** একই গ্রুপিং ও সর্টিং করুন, তবে `offset` দিয়ে প্রথম দশটি রো বাদ দিন।
4. যা থাকল তা একটি গ্রুপে রেখে "Other" নাম দিন।
5. `union` দিয়ে দুই অংশ জুড়ুন।

দুই অংশে একই সর্ট ক্রম লাগবে। না হলে একটি অ্যাকাউন্ট top ten ও "Other" দুটোতে, বা কোনোটিতেই না থাকতে পারে।

ফিল্ডের নামও একই হতে হবে, নইলে `union` সেগুলো মেলাতে পারে না।

offset সহজে পরীক্ষা করা যায়: ৯ দিন, তাহলে দশম অ্যাকাউন্টটি বাকিদের প্রথম হিসেবে দেখা উচিত। আবার ১০ করলে সেটি চলে যায়।
