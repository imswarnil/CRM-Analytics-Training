---
title: 'computeRelative: আগের রোর সঙ্গে রো তুলনা'
description: computeRelative একটি গ্রুপের আগের, পরের বা প্রথম রো পড়ে। দুটি স্ন্যাপশটের আগের স্টেজ, আগের অ্যামাউন্ট ও পরিবর্তন রাখুন।
lang: bn
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: computeRelative কী করে
icon: arrow-up-down
permalink: "/bn/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: একই রো, নাকি রোজুড়ে
- at: 1141
  label: first, previous, current ও next
- at: 1170
  label: সাধারণ ব্যবহার
- at: 1206
  label: যে ফিল্ডগুলো বানাব
- at: 1239
  label: স্ন্যাপশট ফাইল আপলোড করুন
questions:
- q: computeExpression ও computeRelative-এর পার্থক্য কী?
  a: computeExpression একই রোর ফিল্ড ব্যবহার করে। computeRelative সর্ট করা গ্রুপের অন্য রোতে একই ফিল্ড পড়ে, যেমন আগের বা প্রথমটি।
- q: computeRelative-এর একটি ব্যবসার উদাহরণ দিন।
  a: কোন ডিল পিছিয়েছে দেখানো। প্রতি ডিল প্রতি মাসে এক রো থাকলে এটি বর্তমানের পাশে আগের স্টেজ ও অ্যামাউন্ট রাখতে পারে, যাতে পরিবর্তনে ফিল্টার করা যায়।
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
কিছু প্রশ্নে দুটি রো লাগে। এই ডিল গত মাস থেকে বেড়েছে? আগে কোন স্টেজে ছিল? computeExpression নোড একটি রোই দেখে। computeRelative নোড ওপরে-নিচে তাকাতে পারে।

এর চারটি পজিশন: বর্তমান রো, আগেরটি, পরেরটি, আর গ্রুপের প্রথমটি। "last" নেই, তবে উল্টো ক্রমে সর্ট করে পাওয়া যায়।

ড্যাশবোর্ডে window function দিয়ে একই রকম করা যায়। পার্থক্য হলো ডেটাফ্লো উত্তরটি সাধারণ কলাম হিসেবে সেভ করে। তখন তা দিয়ে ফিল্টার ও গ্রুপ করা যায়।

অনুশীলনে একটি ছোট CSV ফাইল। এতে একই অপরচুনিটিগুলো কয়েক মাস ধরে মাসে একবার সেভ করা, সেই সময়ের স্টেজ ও অ্যামাউন্টসহ। এখান থেকে তিনটি ফিল্ড বানাব:

1. আগের স্টেজ।
2. অ্যামাউন্ট বেড়েছে, কমেছে, নাকি একই।
3. শতাংশে পরিবর্তন।

আগে ফাইলটি ডেটাসেট হিসেবে আপলোড করুন আর তৈরি হওয়া পর্যন্ত অপেক্ষা করুন।
