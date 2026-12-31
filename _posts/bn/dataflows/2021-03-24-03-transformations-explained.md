---
title: ডেটাফ্লো ট্রান্সফরমেশন সহজভাবে
description: 'প্রতিটি ডেটাফ্লো নোড কী করে: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update ও register, কখন ব্যবহার করবেন।'
lang: bn
section: dataflows
number: 3
slug: transformations-explained
nav: সব ট্রান্সফরমেশন
icon: shapes
permalink: "/bn/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: ডেটাসেট বিল্ডার
- at: 449
  label: sfdcDigest একটি Salesforce অবজেক্ট পড়ে
- at: 550
  label: Edgemart তৈরি ডেটাসেট লোড করে
- at: 570
  label: Append ও augment
- at: 616
  label: ফিল্ড কম্পিউট করার দুই উপায়
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: append ও augment-এর পার্থক্য কী?
  a: 'append এক সোর্সের রো অন্যটির রোর নিচে বসায়। augment হলো lookup: বাঁ সোর্সের রো রেখে কি দিয়ে ডান সোর্স থেকে কলাম যোগ করে।'
- q: অপরচুনিটি ও অ্যাকাউন্টের augment-এ বাঁ সোর্স কোনটি?
  a: অপরচুনিটি। বাঁ সোর্স কোন রো থাকবে ঠিক করে, আর অ্যাকাউন্ট ফিল্ড ডান থেকে লুকআপ হয়।
- q: কখন edgemart নোড লাগে?
  a: ডেটাফ্লোকে আগে থেকে থাকা ডেটাসেট পড়তে হলে, যেমন CSV ফাইল বা অন্য ডেটাফ্লোর বানানো।
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: ডেটা লেয়ার ভালো করে শিখুন'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**ডেটা পড়া**
- `sfdcDigest` একটি Salesforce অবজেক্ট থেকে ফিল্ড পড়ে।
- `digest` বাইরের কানেকশন থেকে সিঙ্ক করা অবজেক্ট পড়ে।
- `edgemart` আগে থেকে থাকা ডেটাসেট লোড করে, যেমন CSV আপলোড।

**মেলানো**
- `append` রো স্তূপ করে।
- `augment` কি দিয়ে বাড়তি কলাম লুকআপ করে। বিস্তারিত রেকর্ড বাঁয়ে রাখুন, তাই অপরচুনিটি বাঁয়ে, অ্যাকাউন্ট ডানে।

**বদলানো**
- `computeExpression` একই রোর মান থেকে ফিল্ড বানায়।
- `computeRelative` অন্য রো থেকে ফিল্ড বানায়, যেমন আগেরটি।
- `dim2mea` ডাইমেনশনকে মেজার করে।
- `flatten` একটি হায়ারার্কি এক রোতে লেখে।
- `filter` কিছু রো রাখে, `sliceDataset` কলাম বাদ দেয় বা রাখে, আর `update` লুকআপ দিয়ে মান বদলায়।

**সেভ**
- `sfdcRegister` ফলটি ডেটাসেট হিসেবে লেখে।

ডেটাসেট বিল্ডার একটি শর্টকাট যা আপনার হয়ে digest, augment ও register নোড লেখে। হাতে বানালে register নোড ভুলবেন না। এটি ছাড়া কাজ মেমোরিতে হয় আর হারিয়ে যায়।
