---
title: ডেটাফ্লোতে ডুপ্লিকেট রো সরান
description: প্রতি রেকর্ডে শুধু সর্বশেষ রো রাখুন। তারিখ উল্টো সর্ট, computeRelative দিয়ে নতুনতম চিহ্নিত, তারপর filter নোডে বাকি বাদ দিন।
lang: bn
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: ডুপ্লিকেট রো সরান
icon: copy-x
permalink: "/bn/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'লক্ষ্য: প্রতি অপরচুনিটিতে এক রো'
- at: 58
  label: দ্বিতীয় computeRelative নোড যোগ করুন
- at: 86
  label: descending সর্ট, নতুনতম আগে
- at: 177
  label: flag কীভাবে কাজ করে দেখুন
- at: 254
  label: flag-এ ফিল্টার করুন
- at: 344
  label: দুটি ডেটাসেটই যাচাই করুন
questions:
- q: ডেটাফ্লোতে প্রতি কাস্টমারের সর্বশেষ রেকর্ডই কীভাবে রাখবেন?
  a: computeRelative নোডে কাস্টমার ধরে partition করে তারিখ descending সর্ট করুন। যে রোর আগের রো নেই তাকে চিহ্নিত করুন, তারপর filter নোডে শুধু চিহ্নিতগুলো রাখুন।
- q: Status Open এমন রো রাখা filter নোড কীভাবে লিখবেন?
  a: Status:EQ:Open, উদ্ধৃতি ছাড়া। তুলনা case-sensitive। Use SAQL চালু করে SAQL শর্তও লেখা যায়।
snippets:
- title: 'Filter নোড: নতুনতম রো রাখুন'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
প্রতি অপরচুনিটিতে কয়েকটি রো আছে, আর আপনি শুধু নতুনতমটি চান। "last" ফাংশন নেই, তাই উল্টো সর্ট করুন।

1. একই লোড করা ডেটাসেট থেকে একটি computeRelative নোড যোগ করুন।
2. অপরচুনিটি ধরে partition, আর স্ন্যাপশট ডেটে সাজান, **descending**। এখন নতুনতম রো গ্রুপের প্রথমে।
3. DupFlag নামে ফিল্ড যোগ করুন। এটি আগের রো থেকে অপরচুনিটির নাম নেয়, default "N/A"।
4. নতুনতম রোর আগে কিছু নেই, তাই "N/A" পায়। প্রতিটি পুরোনো রো একটি নাম পায়।
5. `DupFlag:EQ:N/A` দিয়ে filter নোড যোগ করুন।
6. ফলটি নতুন ডেটাসেট হিসেবে register করুন।

একটি লোড করা ডেটাসেট দুটি শাখায় ফিড করতে পারে। আবার লোড করতে হয় না।

ফিল্টারের নিজস্ব ছোট সিনট্যাক্স, উদ্ধৃতি ছাড়া। বড়-ছোট অক্ষর গুরুত্বপূর্ণ। ফল খালি হলে আগে সেটি দেখুন।

রানের পর দুটি ডেটাসেটই টেবিল হিসেবে খুলুন। প্রথমটিতে সব মাস। দ্বিতীয়টিতে প্রতি অপরচুনিটিতে এক রো থাকা উচিত।
