---
title: চার্ট কোয়েরিতে বাইন্ডিং পেস্ট করে পরীক্ষা
description: তৈরি বাইন্ডিং চার্টের groups-এ কপি করুন, ডাবল কোট দিন, কোয়েরি ও উইজেটে column map পরিষ্কার করে toggle পরীক্ষা করুন।
lang: bn
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: পেস্ট ও পরীক্ষা
icon: clipboard-check
permalink: "/bn/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: বাইন্ডিং কপি করুন
- at: 1013
  label: group বদলে কোট দিন
- at: 1036
  label: কোয়েরিতে column map
- at: 1072
  label: উইজেটে column map
- at: 1119
  label: দুই জায়গায় কেন
- at: 1171
  label: toggle পরীক্ষা করুন
questions:
- q: বাইন্ডিং পেস্ট করলেন আর এডিটর invalid JSON বলে। কী ভুলেছেন?
  a: সাধারণত চারপাশের ডাবল কোট। পুরো বাইন্ডিংকে JSON-এ টেক্সট মান হতে হয়।
- q: উইজেটের নয়, কোয়েরির column map কখন গুরুত্বপূর্ণ?
  a: কেউ চার্ট মুছে কোয়েরি আবার পেজে টানলে। নতুন উইজেট কোয়েরির map কপি করে।
snippets:
- title: আগে ও পরে
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: Group interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
এডিটর বাইন্ডিং লেখে, তবে সঠিক জায়গায় আপনাকেই রাখতে হয়।

1. বাইন্ডিং কপি করুন।
2. কোয়েরিতে `groups` খুঁজে স্কোয়ার ব্র্যাকেটসহ পুরো মান মুছুন। বাইন্ডিং আগেই তালিকা দেয়।
3. এক জোড়া ডাবল কোট টাইপ করে মাঝে বাইন্ডিং পেস্ট করুন। এডিটর যোগ করে না।
4. কোয়েরিতে `columnMap`-এ স্ক্রল করে ভেতরটা `null` করুন।
5. উইজেট অংশ খুলে একই করুন।
6. সেভ করুন, প্রিভিউ খুলে দুটি পছন্দে ক্লিক করুন।

এখন শুধু গ্রুপিং বদলায়, মেজার এখনো amount-এর যোগফল। এই মুহূর্তে এটাই চান: এক বদল, এক পরীক্ষা।

চার্ট এরর দেখালে আগে উইজেটের column map দেখুন। কোয়েরিরটি পরিষ্কার করে অন্যটি ভোলা সহজ। পুরোনো map এখনো ফলে না থাকা ফিল্ডের নাম বলে।
