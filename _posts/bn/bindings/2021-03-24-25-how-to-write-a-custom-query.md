---
title: toggle-এর জন্য কাস্টম কোয়েরি
description: এমন কাস্টম কোয়েরি বানান যার পছন্দ ফিল্ড, মেজার ও সর্ট নাম বহন করে। এডিটর ডেটাসেট থেকে পড়ে, API নাম টাইপ করতে হয় না।
lang: bn
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: কাস্টম কোয়েরি কলাম
icon: list-checks
permalink: "/bn/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: toggle ও চার্ট যোগ করুন
- at: 319
  label: নিয়ন্ত্রণ করার চার্ট বানান
- at: 370
  label: কাস্টম কোয়েরি বানান
- at: 441
  label: গ্রুপিংয়ের কলাম
- at: 495
  label: মেজারের কলাম
- at: 535
  label: সর্টের কলাম
- at: 608
  label: সিলেকশন required করুন
questions:
- q: CRM Analytics-এ কাস্টম কোয়েরি কী?
  a: ডেটাসেট থেকে নয়, আপনার সংজ্ঞায়িত রোর কোয়েরি। সাধারণত toggle বা list-এ ফিড করে, আর মান বাইন্ডিংয়ে অন্য কোয়েরিতে যায়। আগে static step বলা হতো।
- q: কাস্টম কোয়েরিতে সর্টের কলাম কেন লাগে?
  a: সর্ট মেজারের নাম ব্যবহার করে, যেমন sum_Amount। মেজার বদলালে পুরোনো নাম আর কোয়েরিতে নেই, তাই সর্টও বদলাতে হয়।
snippets:
- title: প্রতি পছন্দ যা বহন করবে
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
advanced editor অনেক টাইপিং বাঁচায়। এই উদাহরণে দুটি পছন্দ, "Opportunity view" ও "Account view", আর প্রতিটি চার্টের গ্রুপিং, মেজার ও সর্ট বদলায়।

1. toggle ও চার্ট যোগ করুন। আগে চার্ট বানান: অপরচুনিটির নাম ধরে amount-এর যোগফল, বেশি থেকে কমে সর্ট।
2. toggle-এ ক্লিক করে ডেটাসেট তালিকায় ফিরুন। নিচে **Create Custom Query** বাছুন।
3. display কলামে দুটি লেবেল টাইপ করুন।
4. dimension টাইপের `group_by` কলাম যোগ করে ডেটাসেট থেকে ফিল্ড বাছুন।
5. measure টাইপের কলাম যোগ করুন: প্রথম পছন্দে amount-এর যোগফল, দ্বিতীয়তে রো কাউন্ট।
6. `sum_Amount` ও `count`-সহ `sort_by` টেক্সট কলাম যোগ করুন।
7. কোয়েরিটি single selection, required করুন।

৪ ও ৫ নম্বরই বড় লাভ। এডিটর ডেটাসেট থেকে API নাম নেয়, তাই বানান ভুল হয় না। সর্ট কলাম সাধারণ টেক্সট, তাই সেটি নিজে যাচাই করুন।
