---
title: Einstein Discovery-র সীমা ও ডিপ্লয়ের পর কী করবেন
nav: সীমা ও পরের ধাপ
description: পরিকল্পনার আগে রো ও কলাম সীমা জানুন, বর্তমান সংখ্যা Salesforce Help-এ দেখুন, ডিপ্লয়ের পর প্রতিটি মডেলে নজর রাখুন।
lang: bn
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/bn/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: ডিপ্লয় ও ভার্সন হিস্ট্রি
- at: 1265
  label: চেনা ডেটায় অনুশীলন
- at: 1278
  label: ফ্রি অর্গের সীমা
- at: 1296
  label: সীমা কোথায় পাবেন
- at: 1327
  label: প্রেডিকশনের সীমা
- at: 1352
  label: ডিপ্লয় করাতে নজর রাখুন
questions:
- q: Einstein Discovery মডেলে কত রো ও কলাম লাগে?
  a: 'জানা ফলসহ অন্তত ৪০০ রো ও ৩টি কলাম: ফল ও দুটি ইনপুট। সর্বোচ্চ ২ কোটি রো।'
- q: হাজার ইউজার প্রেডিকশন দেখলে কোন সীমা গুরুত্বপূর্ণ?
  a: একটি সময়ে অর্গ কত প্রেডিকশন চালাতে পারে। স্কোর হওয়া রেকর্ড, তারা কত ঘন বদলায় ও বাল্ক স্কোরিং গুনে লাইসেন্সের সঙ্গে তুলনা করুন।
links:
- title: 'Salesforce Help: Einstein Discovery-র সীমা ও শর্ত (Capacities and Requirements)'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead: একটি মডেল ডিপ্লয় করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
মডেল পছন্দ হলে একই স্ক্রিন থেকে ডিপ্লয় করা যায়। ভার্সন হিস্ট্রি পুরোনো রান রাখে, তাই ফিরতে পারেন।

আসল প্রজেক্ট পরিকল্পনার আগে সীমা দেখুন। Salesforce Help-এ "Einstein Discovery Capacities and Requirements" সার্চ করুন। মডেল বানানোর প্রধানগুলো:

- ফল জানা এমন অন্তত ৪০০ রো
- সর্বোচ্চ ২ কোটি রো
- অন্তত ৩টি কলাম: ফল ও আরও দুটি

ফ্রি প্র্যাকটিস অর্গ পেইড অর্গের চেয়ে কম দেয়। ভিডিওর সংখ্যাগুলো ২০২১ সালের স্মৃতি থেকে, তাই বর্তমান পেজ দেখুন।

কতগুলো প্রেডিকশন চালানো যায় তারও সীমা আছে। পুরো কোম্পানিকে স্কোরের প্রতিশ্রুতির আগে রেকর্ড সংখ্যাকে বদলের হার দিয়ে গুণ করুন।

ডিপ্লয়মেন্টের পর মাঝে মাঝে Model Manager খুলুন। alert ও কমতে থাকা accuracy খুঁজুন।

অনুশীলনে কাজ বা শখের এমন কিছুর ফাইল লোড করুন যা ভালো জানেন। অন্যের ডেটার চেয়ে অনেক দ্রুত অদ্ভুত ইনসাইট লক্ষ করবেন।
