---
title: Einstein Discovery-তে k-fold cross-validation
nav: Cross-validation
description: একটি টেস্ট ভাগ ভাগ্যক্রমে ভুল মডেল বেছে নিতে পারে। cross-validation কীভাবে প্রতিটি রো ট্রেনিং ও টেস্টে ব্যবহার করে সৎ ভুল দেয়।
lang: bn
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/bn/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: ট্রেনিং ও টেস্ট ডেটা অদলবদল
- at: 676
  label: একটি ভাগের দুর্বলতা
- at: 702
  label: দুই অর্ধেক, দুই সেরা মান
- at: 728
  label: গড় নিন, তারপর সব রো
- at: 756
  label: ভুলের সৎ অনুমান
- at: 782
  label: Einstein Discovery-তে চারটি fold
questions:
- q: k-fold cross-validation কী করে?
  a: ডেটাকে k অংশে কাটে। প্রতিটি অংশ একবার টেস্ট সেট হয় যখন মডেল বাকিগুলো থেকে শেখে, আর ফলগুলোর গড় নেওয়া হয়।
- q: Einstein Discovery কতগুলো fold ব্যবহার করে?
  a: চারটি। প্রতিটি fold-এ প্রায় ২৫% রো, আর মেট্রিক্স পেজ প্রতিটি fold-এর ফল দেখায়।
- q: একটি fold অন্যগুলোর চেয়ে অনেক খারাপ। এর মানে কী হতে পারে?
  a: মডেল স্থিতিশীল নয়। ডেটা হয়তো খুব কম, বা রোর একটি গ্রুপ বাকিদের থেকে খুব আলাদা।
links:
- title: 'Einstein Discovery: আমার মডেল আসলে কতটা ভালো?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
প্রথম পরীক্ষায় সেরা lambda ছিল ০.৮৪৪। এবার দুই অর্ধেক অদলবদল করুন: পুরোনো টেস্ট পয়েন্টে ট্রেইন করে পুরোনো ট্রেনিং পয়েন্টে পরীক্ষা করুন। অন্য lambda জেতে। তাই একটি ভাগে আপনার সেরা মডেল ভাগ্যের ওপর নির্ভর করে।

cross-validation এর সমাধান:

1. ডেটাকে সমান অংশে কাটুন।
2. একটি অংশ পরীক্ষার জন্য রেখে বাকিগুলোতে ট্রেইন করুন।
3. প্রতিটি অংশ একবার টেস্ট হওয়া পর্যন্ত পুনরাবৃত্তি করুন।
4. সেরা গড়ের সেটিংটি নিন।
5. সব রোতে চূড়ান্ত মডেল বানান।

কোনো রো নষ্ট হয় না, কারণ শেষে প্রতিটি ট্রেনিংয়ে লাগে।

আরও সৎ ভুলও পান। যে রো থেকে শিখেছে তাতে মাপলে চূড়ান্ত মডেলের mean squared error ১.৫৮। আলাদা করে রাখা রোতে ২.৬৮। দ্বিতীয় সংখ্যাটিই ইউজারদের বলবেন।

উদাহরণে দুটি অংশ। Einstein Discovery চারটি ব্যবহার করে। এতে overfitting-এর ঝুঁকি অনেক কমে, তবে কোনো কলামে আগেই উত্তর থাকলে সাহায্য করতে পারে না।
