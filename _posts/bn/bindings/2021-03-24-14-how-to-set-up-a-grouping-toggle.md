---
title: 'ডায়নামিক গ্রুপিং: toggle সেটআপ'
description: 'গ্রুপিং বদলানো চার্ট প্রস্তুত করুন: চার্ট কোয়েরি ও ফিল্ড API নামসহ কাস্টম কোয়েরি বানান, toggle দিন, সিলেকশন required করুন।'
lang: bn
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: গ্রুপিংয়ের toggle
icon: toggle-left
permalink: "/bn/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: use case
- at: 95
  label: যা বানাতে চাই
- at: 126
  label: চার্ট কোয়েরি বানান
- at: 204
  label: কাস্টম কোয়েরি বানান
- at: 230
  label: ফিল্ডের API নাম ব্যবহার করুন
- at: 287
  label: JSON-এ দুটি কোয়েরি দেখুন
- at: 331
  label: সিলেকশন required করুন
questions:
- q: ডায়নামিক গ্রুপিংয়ের মান API নাম হতে হয় কেন?
  a: মানটি কোয়েরিতে ফিল্ডের জায়গা নেয়, আর কোয়েরি শুধু API নাম চেনে। লেবেল শুধু ইউজার দেখা toggle-এর।
- q: গ্রুপিংয়ের toggle single selection (required) হওয়া উচিত কেন?
  a: বাইন্ডিং ব্যবহার করা চার্টের সবসময় গ্রুপিং লাগে। ইউজার toggle খালি করতে পারলে বাইন্ডিং কিছু দিত না আর চার্ট ফেল করত।
snippets:
- title: toggle-এর পেছনের কাস্টম কোয়েরি
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: কাস্টম কোয়েরি অন্য কোয়েরির সঙ্গে বাইন্ড করুন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
লক্ষ্য একটি চার্ট ও একটি toggle। "Type" বাছলে বার অ্যাকাউন্ট টাইপ দেখায়। "Industry" বাছলে একই চার্ট ইন্ডাস্ট্রি দেখায়।

1. দুটি ফিল্ডই আছে এমন ডেটাসেটে কোয়েরি বানান। অ্যাকাউন্ট টাইপ ধরে গ্রুপ করে স্পষ্ট নাম দিন, কারণ বাইন্ডিং এর ID ব্যবহার করবে।
2. পছন্দগুলোর কাস্টম কোয়েরি বানান। display ইউজার যা পড়েন। value ফিল্ডের API নাম, যেমন `AccountId.Type`।
3. ড্যাশবোর্ডে toggle রেখে কাস্টম কোয়েরিতে যুক্ত করুন।
4. সেই কোয়েরির selection type single selection, required দিন।
5. JSON ছোঁয়ার আগে ড্যাশবোর্ড সেভ করুন।

মানটি API নামের সঙ্গে হুবহু, একই বড় হাতের অক্ষরসহ মিলতে হবে। এখানে ছোট বানান ভুল পরে ভাঙা বাইন্ডিংয়ের মতো দেখায়।

প্রতি কোয়েরির ID টুকে রাখুন। ডিজাইনার প্রায়ই আপনার লেখা নামে `_1`-এর মতো সংখ্যা যোগ করে।
