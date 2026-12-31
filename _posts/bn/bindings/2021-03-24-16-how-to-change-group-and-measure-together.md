---
title: এক toggle-এ গ্রুপ ও মেজার বদলান
description: চার্টের groups-এর বাইন্ডিং লিখুন, তারপর কাস্টম কোয়েরিতে দ্বিতীয় মান দিন, যাতে এক ক্লিকে মেজারও count থেকে sum হয়।
lang: bn
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: গ্রুপ ও মেজার বাইন্ড
icon: chart-column
permalink: "/bn/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: group বাইন্ডিং লিখুন
- at: 634
  label: ব্র্যাকেট বন্ধ করে পরীক্ষা
- at: 672
  label: প্রতি পছন্দে একাধিক মান
- at: 698
  label: মান হিসেবে মেজার
- at: 754
  label: মেজার বাইন্ড করুন
questions:
- q: এক toggle কীভাবে গ্রুপিং ও মেজার একসঙ্গে বদলাবে?
  a: কাস্টম কোয়েরির প্রতি পছন্দে দুটি মান দিন, একটি ফিল্ডসহ, একটি মেজারসহ। groups প্রথমটিতে ও measures দ্বিতীয়টিতে বাইন্ড করুন।
- q: compact মেজারে রো কাউন্ট কীভাবে লেখেন?
  a: count ও তারা চিহ্নের জোড়া হিসেবে। sum হলো sum ও ফিল্ডের API নামের জোড়া।
snippets:
- title: প্রতি পছন্দ একটি ফিল্ড ও মেজার বহন করে
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: দুটি বাইন্ডিংসহ চার্ট কোয়েরি
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Measure interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
toggle প্রস্তুত, column map পরিষ্কার। এবার যুক্ত করুন।

**গ্রুপিং।** চার্ট কোয়েরিতে `groups`-এর ভেতরটা কাস্টম কোয়েরির মান কলাম নেওয়া বাইন্ডিং দিয়ে বদলান। `asObject`-সহ `column` তালিকা দেয়, তাই স্কোয়ার ব্র্যাকেটও প্রতিস্থাপন করে।

**মেজার।** এক পছন্দ একাধিক মান বহন করতে পারে। JSON-এ প্রতি পছন্দে দ্বিতীয় key যোগ করুন, যেমন `measure`, আর তাতে ফাংশন ও ফিল্ডের জোড়া রাখুন। তারপর `measures` সেই key-তে বাইন্ড করুন। এখন "Type" রো কাউন্ট আর "Industry" amount-এর যোগফল দেখায়।

প্রথম বাইন্ডিংয়ের পর পরীক্ষা করুন, দ্বিতীয়টি লেখার আগে। একসঙ্গে দুটো দিয়ে চার্ট ফেল করলে কোনটি ভুল জানেন না।

JSON-এর ভেতরে বাইন্ডিংয়ের প্রতি ডাবল কোটের আগে ব্যাকস্ল্যাশ লাগে। এই ভুলই সবচেয়ে বেশি করবেন। কাজ করা একটি বাইন্ডিং কপি করে নাম বদলান।
