---
title: reference line-এর মান ও লেবেল বাইন্ড
description: reference line-এর মানে result বাইন্ডিং, লেবেলে default টেক্সটসহ selection বাইন্ডিং দিন, দুটো জুড়ে সংখ্যাটি round করুন।
lang: bn
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: মান ও লেবেল বাইন্ড
icon: ruler
permalink: "/bn/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: JSON-এ reference line খুঁজুন
- at: 1403
  label: উদাহরণের syntax নিন
- at: 1489
  label: মান বাইন্ড করুন
- at: 1562
  label: ID ও ফিল্ড নাম যাচাই
- at: 1611
  label: সিলেক্ট করা ইন্ডাস্ট্রি থেকে লেবেল
- at: 1675
  label: কিছু সিলেক্ট না থাকলে টেক্সট
- at: 1727
  label: এক লেবেলে দুটি বাইন্ডিং
- at: 1802
  label: সংখ্যাটি round করুন
questions:
- q: এক টেক্সট প্রপার্টিতে দুটি বাইন্ডিং থাকতে পারে?
  a: হ্যাঁ। সাধারণ টেক্সট লিখে প্রতিটি বাইন্ডিং নিজের ডাবল কার্লি ব্র্যাকেটে রাখুন। চূড়ান্ত টেক্সট জুড়ে দেয়।
- q: বাইন্ডিং টেক্সটে দেখানো সংখ্যা কোথায় round করেন?
  a: সোর্স কোয়েরিতে, যেমন SAQL-এর round দিয়ে। বাইন্ডিং মান যেমন আছে পাঠায়।
snippets:
- title: ড্যাশবোর্ড অনুসরণ করা reference line
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: লুকানো কোয়েরিতে round
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: reference line ও লেবেল সেট করুন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
রেখার একটি মান ও লেবেল, দুটোই বাইন্ড করা যায়।

**রেখাটি খুঁজুন।** JSON-এ আপনার reference line-এর টেক্সট খুঁজুন। চার্ট উইজেটে রেখা যোগ করলে একবার, উইজেটের নিচে আসে। কোয়েরি বানানোর সময় যোগ করলে কোয়েরিতেও আসে। উইজেটের নিচেরটি ইউজার দেখেন।

**মান।** লুকানো কোয়েরি থেকে `.result`-সহ `avg_Amount` নিন। এখন কেউ স্টেট সিলেক্ট করলে রেখা সরে।

**লেবেল।** মানুষ যে চার্টে ক্লিক করেন তা থেকে `.selection`-সহ ইন্ডাস্ট্রি নিন। কিছু সিলেক্ট না থাকলে `coalesce` "All industries" লেখে।

**দুটো একসঙ্গে।** লেবেল সাধারণ টেক্সট, তাই মাঝে একটি শব্দসহ দুটি বাইন্ডিং রাখতে পারে: ইন্ডাস্ট্রি, "average", ও অ্যামাউন্ট।

সংখ্যায় অনেক দশমিক থাকলে লুকানো কোয়েরিতে round করুন। আর কোনো উইজেট সেই কোয়েরি ব্যবহার করে না, তাই বদল নিরাপদ।

দুটি নাম থেকে বেশিরভাগ এরর। কোয়েরি ID প্রায়ই `_1`-এ শেষ, যা আপনি লেখেননি। আর মেজার `avg_Amount`, চার্টে দেখা লেবেল নয়।

বদলের পর লেবেল না থাকলে চার্টে হয়তো জায়গা নেই। ভুল খোঁজার আগে উইজেট বড় করুন।
