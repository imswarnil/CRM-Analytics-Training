---
title: 'Einstein Discovery for Reports: Analyze বোতামের ব্যবহার'
nav: রিপোর্ট অ্যানালাইজ করুন
description: Salesforce রিপোর্টে Analyze ক্লিক করে দেখুন কোন মান প্রত্যাশার চেয়ে বেশি বা কম আসে, তারপর ইনসাইট সার্চ ও ফিল্টার করুন।
lang: bn
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/bn/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: আগে এর কী নাম ছিল
- at: 28
  label: Analyze বোতাম
- at: 42
  label: অকারেন্স অ্যানালাইসিস
- at: 79
  label: কোনো মান সার্চ করুন
- at: 106
  label: শুধু নেগেটিভ ইনসাইট দেখান
questions:
- q: রিপোর্টে Analyze বোতাম কাজ করার আগে কী কী লাগে?
  a: CRM Analytics Plus লাইসেন্স, "Can Run Einstein Discovery for Reports" পারমিশন, এবং অন্তত ২টি কলাম ও ৫০টি রো-র একটি ট্যাবুলার বা সামারি রিপোর্ট।
- q: Einstein Discovery for Reports ব্যবহার করতে কি ডেটাসেট লাগে?
  a: না। এটি রিপোর্টের রোগুলোর ওপরেই কাজ করে, তাই আগে ডেটা সিঙ্ক করা বা রেসিপি বানানো লাগে না।
- q: যে রিপোর্ট অ্যানালাইজ করবেন তার আকারের সীমা কী?
  a: সর্বোচ্চ ৫০টি কলাম ও ৫,০০,০০০ রো। ID কলাম এবং ১০০টির বেশি আলাদা মানের কলাম বাদ দিন।
links:
- title: 'Trailhead: রিপোর্টের নতুন ইনসাইট খুঁজুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
ইনসাইট পেতে ডেটাসেট লাগে না। Einstein Discovery for Reports, আগে যার নাম ছিল Einstein Data Insights, সাধারণ Salesforce রিপোর্টেই কাজ করে।

1. রিপোর্ট খুলে **Analyze** ক্লিক করুন।
2. প্রথমবার এটি নিজে থেকেই একটি অকারেন্স অ্যানালাইসিস শুরু করে।
3. প্যানেলে ইনসাইটগুলো পড়ুন।

অকারেন্স অ্যানালাইসিস রো গোনে। এটি বলে কোন মান আপনার প্রত্যাশার চেয়ে বেশি বা কম আসে। উদাহরণে সবচেয়ে বেশি দেখা সাপ্লাই গ্রুপ হলো car accessories। জেতা ডিলে ও Mid-Atlantic অঞ্চলেও এটি বেশি দেখা যায়।

যা খুঁজছেন তা পেতে সার্চ বক্সে কোনো কলাম বা মান টাইপ করুন, অথবা পজিটিভ ও নেগেটিভ ইনসাইটের ফিল্টার ব্যবহার করুন। এই অ্যানালাইসিসে নেগেটিভ মানে খারাপ নয়। মানে মানটি অন্যগুলোর চেয়ে কম আসে।

বোতামটি না থাকলে আগে লাইসেন্স ও পারমিশন দেখুন। তারপর রিপোর্টের ধরন: ট্যাবুলার বা সামারি হতে হবে, অন্তত ৫০টি রোসহ।
