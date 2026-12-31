---
title: 'asEquality: SAQL কোয়েরিতে ফিল্টার বাইন্ড'
description: 'SAQL কোয়েরিতে asEquality পুরো ফিল্টার শর্ত লেখে: ফিল্ড, operator ও সিলেক্ট করা মান। একটি, অনেক বা শূন্যে কী করে।'
lang: bn
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: SAQL কোয়েরি ফিল্টার
icon: funnel
permalink: "/bn/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: SAQL কোয়েরি আলাদা দেখায়
- at: 1210
  label: SAQL ফিল্টার কীভাবে লেখে
- at: 1238
  label: ফিল্ডের নাম কোয়েরিতে নেই
- at: 1256
  label: asEquality শর্ত লেখে
- at: 1288
  label: গ্রুপ ও ক্রমের মিলে যাওয়া ফাংশন
questions:
- q: একটি ও কয়েকটি মানে asEquality কী ফেরত দেয়?
  a: একটি মানে field == value লেখে। তালিকায় সব মানসহ in operator।
- q: কোনো রো সিলেক্ট না থাকলে asEquality কী করে?
  a: সবকিছু গ্রহণ করা শর্ত লেখে, তাই কোয়েরি ফিল্টার হয় না। রো সিলেক্ট থাকলেও মান null হলে is null-এ ফিল্টার করে।
- q: SAQL কোয়েরির group by কোন ফাংশন বাইন্ড করে?
  a: asGrouping। SAQL-এর দরকারি রূপে একটি ফিল্ড, বা ব্র্যাকেটের মাঝে কয়েকটি লেখে।
snippets:
- title: প্রতিটি সিলেক্ট করা স্টেজে ফিল্টার
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: ফিল্টার যা হয়
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: ফিল্টার interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
SAQL-এ ফিল্টার একটি বাক্য: `filter q by` একটি ফিল্ড, operator ও মান। বাইন্ডিংকে সেই বাক্য লিখতে হয়, তাই এখানে `asObject` সাহায্য করে না।

`asEquality("StageName")` আপনার হয়ে করে। আর্গুমেন্ট হিসেবে ফিল্ডের নাম দেন। ফাংশন operator যোগ করে মান সঠিক রূপে বসায়। তাই বাইন্ডিংয়ের বাইরে কোয়েরিতে ফিল্ড নাম দেখেন না, যা প্রথমবার অদ্ভুত লাগে।

কী লেখে তা ডেটার ওপর নির্ভর করে:

- `cell` থেকে একটি মান: field সমান value
- `column` থেকে তালিকা: field তালিকার মধ্যে
- সিলেকশন নেই: প্রতিটি রো পার হতে দেওয়া শর্ত

SAQL-এর অন্য অংশেও একই রকম ফাংশন: `asGrouping`, `asOrder`, `asProjection`, `asRange` ও `asDateRange`।

আর্গুমেন্ট হলো যে কোয়েরি ফিল্টার করছেন তার ফিল্ড। সোর্স কোয়েরির ফিল্ড থেকে নাম আলাদা হতে পারে, তাই বাইন্ডিং কপি করলে দুটি নাম যাচাই করুন।
