---
title: চার্টের মেজার ও সর্ট ক্রম বাইন্ড
description: কাস্টম কোয়েরি মেজার দুই কলামে রাখে, ফাংশন ও ফিল্ড। row দিয়ে দুটো বাইন্ড করুন, তারপর সর্ট নাম টেক্সট হিসেবে।
lang: bn
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: মেজার ও সর্ট
icon: arrow-down-narrow-wide
permalink: "/bn/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: মেজার এখনো স্থির
- at: 1208
  label: মেজারে row ব্যবহার করুন
- at: 1252
  label: ফাংশন ও ফিল্ড
- at: 1310
  label: selection, object, কপি
- at: 1353
  label: সর্ট টেক্সট হিসেবে বাইন্ড
- at: 1469
  label: পূর্ণ toggle পরীক্ষা
questions:
- q: row মেজারে কাজ করে কিন্তু ফিল্টারে নয় কেন?
  a: measures প্রপার্টি তালিকার তালিকা, আর row ঠিক তা-ই দেয়। ফিল্টার একটি সাধারণ তালিকা চায়।
- q: মেজার বাইন্ডের পর চার্ট শুধু এক পছন্দে ফেল করে। কোথায় দেখবেন?
  a: সর্ট দেখুন। হয়তো এখনো অন্য পছন্দের মেজারের নাম, যা এখন কোয়েরিতে নেই।
snippets:
- title: মেজারে ফাংশন ও ফিল্ড লাগে
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: সর্টে একটি নাম লাগে
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: Measure interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
চার্টের দুটি অংশ এখনো স্থির: মেজার ও সর্ট।

**মেজার।** কাস্টম কোয়েরি মেজার দুই কলামে রাখে, ফাংশন ও ফিল্ড। দুটোই লাগে, তাই **row** বেছে আগে ফাংশন কলাম ও পরে ফিল্ড কলাম। ক্রম গুরুত্বপূর্ণ, কারণ কোয়েরি আগে ফাংশন আশা করে। ফল তালিকার তালিকা, `measures` যা রাখে। selection ও object বেছে কপি করে ব্র্যাকেটসহ পুরো মান বদলান।

**সর্ট।** এখানে বিদ্যমান কোটের ভেতরে শুধু একটি নাম বদলান, যেমন `sum_Amount`। টেক্সট হিসেবে একটি মান যথেষ্ট: `cell`, row 0, কলাম `sort_by`, string হিসেবে। ব্র্যাকেট ও কোট যেমন আছে রাখুন।

এটি বাইন্ডিংয়ের প্রধান নিয়ম আবার দেখায়। যা বদলাচ্ছেন দেখুন, আর একই আকার ফেরত দেওয়া ফাংশন বাছুন।

সেভের পর এক ক্লিক গ্রুপিং, মেজার ও ক্রম বদলায়। একই প্যাটার্নে top five ও bottom five বদলানো বা টেবিলের কলাম পাল্টানো যায়।
