---
title: 'Result বাইন্ডিং: বিবরণ থেকে প্যারেন্টে ফিল্টার'
description: product family শুধু প্রোডাক্ট ডেটাসেটে। লুকানো কোয়েরি ও result বাইন্ডিং অপরচুনিটি ফেরত পাঠায়, চার্ট ক্লিক অনুসরণ করে।
lang: bn
section: bindings
number: 20
slug: what-is-a-result-binding
nav: Result বাইন্ডিং
icon: waypoints
permalink: "/bn/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: কানেকশন যথেষ্ট না হলে
- at: 57
  label: product family শুধু প্রোডাক্টে
- at: 97
  label: সেতু হিসেবে লুকানো কোয়েরি
- at: 140
  label: ১০,০০০ রোর সীমা
questions:
- q: Connect Data Sources কেন product family-র ক্লিক অপরচুনিটি চার্টে পাঠাতে পারে না?
  a: অপরচুনিটি ডেটাসেটে product family ফিল্ড নেই, তাই যুক্ত করার কিছু নেই। দুটি ডেটাসেটে থাকা ফিল্ড লাগে, যেমন অপরচুনিটি ID।
- q: result বাইন্ডিংয়ের ঝুঁকি কী?
  a: শুধু তার কোয়েরির ফেরত দেওয়া রো পাঠায়, তাই রো সীমা সতর্কতা ছাড়াই তালিকা কাটতে পারে। খুব লম্বা তালিকায় ফিল্টার ফেল বা ড্যাশবোর্ড ধীরও হতে পারে।
snippets:
- title: প্রোডাক্ট ডেটাসেটে লুকানো কোয়েরি
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: ভিন্ন ডেটাসেটের কোয়েরি বাইন্ড করুন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
এক ডেটাসেটে অপরচুনিটি, অন্যটিতে প্রোডাক্ট। অপরচুনিটির নাম বা ইন্ডাস্ট্রিতে কানেক্ট কাজ করে, কারণ দুটোতেই ফিল্ডগুলো। product family আলাদা। শুধু প্রোডাক্টের দিকে আছে।

result বাইন্ডিং দুই অংশে সেতু বানায়:

1. অপরচুনিটি ধরে গ্রুপ করা প্রোডাক্ট ডেটাসেটে লুকানো কোয়েরি। কেউ "Accessories" ক্লিক করলে ফেসেটিং শুধু accessories-ওয়ালা অপরচুনিটি রাখে।
2. প্রতি অপরচুনিটি চার্টে ফিল্টার, যা result থেকে এই অপরচুনিটি তালিকা নেয়।

দুর্বল দিক তালিকার আকার। ১০,০০০-এর বেশি মান কাজ করবে না। লুকানো কোয়েরির সীমাও গুরুত্বপূর্ণ: ডিজাইনারে বানানো কোয়েরি সাধারণত ২,০০০ রোতে থামে, তাই তালিকা লম্বা হতে পারলে সীমা বাড়ান।

বানানোর আগে ইউজার কী চান জিজ্ঞেস করুন। প্রশ্ন আসলে প্রোডাক্ট নিয়ে হলে প্রোডাক্ট ড্যাশবোর্ডে লিংক প্রায়ই ভালো উত্তর।
