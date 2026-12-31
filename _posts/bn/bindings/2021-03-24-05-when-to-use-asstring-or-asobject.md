---
title: CRM Analytics বাইন্ডিংয়ে asString বনাম asObject
description: বাইন্ডিংয়ের শেষে asString ও asObject কী করে, cell, column ও row-এর কোন আকার লাগে, আর যে JSON বদলাচ্ছেন তা কীভাবে যাচাই করবেন, জানুন।
lang: bn
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString না asObject
icon: table-properties
permalink: "/bn/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: বাইন্ডিংয়ের শেষ অংশ
- at: 1317
  label: প্রতিটি কী ফেরত দেয়
- at: 1379
  label: row হলো তালিকার তালিকা
- at: 1403
  label: যা বদলান তার আকার মেলান
- at: 1452
  label: রং একটি string
questions:
- q: কখন asObject আর কখন asString?
  a: কোয়েরি তালিকা বা অবজেক্ট আশা করলে, যেমন ফিল্টার মান বা compact form-এর মেজার, asObject। টেক্সট আশা করলে, যেমন রং বা লেবেল, asString।
- q: বাইন্ডিংয়ের শেষে serialization ফাংশন লাগে?
  a: হ্যাঁ। selection ফাংশন ডেটা বাছে, আর শেষ ফাংশন কোয়েরি বা উইজেট প্রপার্টির প্রত্যাশিত রূপ দেয়।
---
বাইন্ডিংয়ের শেষ অংশ ডেটার রূপ ঠিক করে।

- `asString()` ডেটাকে ডাবল কোটের ভেতরের টেক্সট করে। ফাইলে যেখানে টেক্সট, যেমন রং, সেখানে ব্যবহার করুন।
- `asObject()` ডেটা না বদলে পাঠায়। ফাইলে যেখানে তালিকা, যেমন groups বা ফিল্টার মান, সেখানে ব্যবহার করুন।

compact form কোয়েরিতে এই দুটিই সবচেয়ে বেশি লাগে। SAQL কোয়েরির নিজস্ব সেট আছে, যেমন `asRange`, `asProjection` ও `asGrouping`।

আকার selection ফাংশনের ওপরও নির্ভর করে:

- `cell` একটি মান দেয়।
- `column` একটি তালিকা দেয়।
- `row` এমন তালিকা দেয় যার ভেতরে তালিকা আছে।

JSON-এর অংশ প্রতিস্থাপনের আগে এখন কী আছে দেখুন আর স্কোয়ার ব্র্যাকেট গুনুন। compact form-এর মেজারে তালিকার ভেতরে তালিকা থাকে। ব্যাকগ্রাউন্ডের রং শুধু টেক্সট। আপনার বাইন্ডিং অন্য আকার ফেরত দিলে উইজেট এরর দেখাতে পারে।
