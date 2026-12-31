---
title: সাধারণ ভাষায় প্রশ্ন করে চার্ট পান
nav: সাধারণ ভাষায় জিজ্ঞাসা
description: '"amount by industry"-র মতো প্রশ্ন টাইপ করে চার্ট পান। কোন সেটিং চালু করতে হয় এবং প্রশ্ন কীভাবে লিখলে কাজ করে, জানুন।'
lang: bn
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/bn/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: টাইপ করা প্রশ্ন কেন জরুরি
- at: 919
  label: পেছনের সেটিং
- at: 945
  label: মেজার আগে রাখুন
- at: 970
  label: রংগুলো সঙ্গে আসে
questions:
- q: লেন্সে প্রশ্ন টাইপ করার বক্সটি নেই। কী যাচাই করবেন?
  a: দেখুন Setup-এর Analytics সেটিংসে Enable Conversational Exploration চালু আছে কি না।
- q: টাইপ করা প্রশ্ন যাতে ভালো কাজ করে, ডেটাসেট কীভাবে প্রস্তুত করবেন?
  a: কথাবার্তায় মানুষ যে নাম ব্যবহার করেন ফিল্ডকে সেই নাম দিন, যেমন Account Name বা Industry, আর অদরকারি ফিল্ড লুকান। তখন সাজেশনগুলো বোঝা সহজ।
links:
- title: 'Trailhead: conversational কোয়েরি দিয়ে ড্যাশবোর্ড বানান'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
প্রশ্ন টাইপ করলে লেন্স চার্ট বানিয়ে দেয়। Salesforce একে বলে conversational exploration। কোন বোতামে ডেটা গ্রুপ হয় যাঁরা জানেন না, তাঁদের কাজে লাগে।

অ্যাডমিন একবার চালু করেন, Setup-এ Analytics সেটিংসের নিচে।

তারপর ডেটাসেট খুলে টাইপ করুন। মেজার দিয়ে শুরু করুন, তারপর কীভাবে ভাগ করবেন বলুন:

- `amount by industry`
- একই প্রশ্ন, দ্বিতীয় গ্রুপ হিসেবে অ্যাকাউন্ট টাইপসহ

টাইপ করতে করতে সাজেশন আসে। যেটি সঠিক ফিল্ডের নাম বলে সেটি বাছুন, কারণ "industry" একাধিক অবজেক্টে থাকতে পারে। চার্ট সঙ্গে সঙ্গে বদলায়, আর সেখান থেকে লেন্সের সাধারণ টুল দিয়ে এগোতে পারেন।

Fields প্যানেলে সেট করা লেবেল ও রং এখানেও ব্যবহার হয়। ওই কাজটি আগে করার এটি ভালো কারণ: মানুষ টাইপ করেন "rep name", `OwnerId.Name` নয়।

উত্তর অদ্ভুত লাগলে পড়ুন চার্ট কী মাপছে বলে। সাধারণ কারণ হলো সাজেশন থেকে কাছাকাছি একটি ভুল ফিল্ড বাছা, হিসাবের ভুল নয়।
