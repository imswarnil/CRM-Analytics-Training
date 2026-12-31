---
title: ড্যাশবোর্ডে লগ-ইন ইউজারের নাম দেখান
description: ড্যাশবোর্ড দেখছেন এমন মানুষের User অবজেক্ট কোয়েরি করে result বাইন্ডিংয়ে টেক্সট উইজেটে নাম দেখান। ক্লিক লাগে না।
lang: bn
section: bindings
number: 29
slug: how-to-show-the-user-name
nav: ইউজারকে অভিবাদন
icon: user-check
permalink: "/bn/bindings/how-to-show-the-user-name/"
video: "-PB3oVmmQy8"
start: 1555.0
end: 1974.7
moments:
- at: 1555
  label: 'পরিকল্পনা: এক ইউজার, এক টেক্সট'
- at: 1625
  label: টেক্সট উইজেট যোগ করুন
- at: 1653
  label: Salesforce Direct কোয়েরি বানান
- at: 1739
  label: লগ-ইন ইউজারে ফিল্টার
- at: 1855
  label: এডিটরে টেক্সট খুলুন
- at: 1893
  label: নাম বাইন্ড করুন
questions:
- q: User অবজেক্টে direct কোয়েরি কার অ্যাক্সেসে চলে?
  a: Integration User নয়, ড্যাশবোর্ড দেখছেন এমন মানুষের অ্যাক্সেসে। ফিল্ডে অ্যাক্সেস না থাকলে তার মান দেখেন না।
- q: অভিবাদনে .selection নয়, .result কেন?
  a: ইউজার কোয়েরিতে কেউ ক্লিক করেন না। ড্যাশবোর্ড খোলার সময় চলে এক রো দেয়, তাই বাইন্ডিং result থেকে নাম নেয়।
- q: টেক্সট উইজেটে বাইন্ডিংয়ের চারপাশে বাড়তি কোট দেন না কেন?
  a: এটি আগেই কোটওয়ালা টেক্সটের ভেতরে। বাড়তি কোট JSON ভাঙত বা পেজে দেখাত।
snippets:
- title: এক ইউজারের direct কোয়েরি
  lang: text
  code: |
    SELECT Id, Name, Username
    FROM User
    WHERE Id = '!{User.Id}'
- title: টেক্সট উইজেট
  lang: json
  code: '"text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"

    '
---
"Hi Maria, here are your KPIs" মানুষের পছন্দের ছোট বিষয়, আর প্রথম result বাইন্ডিং হিসেবে ভালো।

1. কোয়েরি বানিয়ে User অবজেক্টে **Salesforce Direct** বাছুন। এটি লাইভ কোয়েরি, ডেটাসেট নয়।
2. values টেবিলে বদলে শুধু ID, name ও username রাখুন।
3. query mode খুলে ID-তে শর্ত যোগ করুন। বিস্ময়চিহ্নসহ placeholder লগ-ইন ইউজারকে বোঝায়।
4. চালান। একটি রো পাওয়া উচিত, আপনি নিজে।
5. টেক্সট উইজেট যোগ করে সিলেক্ট করে advanced editor খুলুন।
6. ইউজার কোয়েরিতে interaction বানান: cell, row 0, name ফিল্ড, result, string।
7. টেক্সটে শব্দগুলোর মাঝে পেস্ট করুন।

শেয়ারের আগে দ্বিতীয় ইউজার দিয়ে পরীক্ষা করুন। নাম বদলায় কি না ও ফিল্ডে অ্যাক্সেস আছে কি না দেখবেন।

একই কোয়েরি ফিল্টারে ব্যবহার করা যায়, যেমন ইউজারের নিজের দেশ দিয়ে ড্যাশবোর্ড খুলতে।
