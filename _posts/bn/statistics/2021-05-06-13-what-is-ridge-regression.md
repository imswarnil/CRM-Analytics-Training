---
title: ridge regression কী? whack-a-mole উদাহরণ
nav: Ridge regression
description: ridge regression coefficient নিচে ঠেলে, যাতে দুর্বল সংকেত ফিকে হয়। lambda কী করে আর খুব ছোট বা বড় হলে কী হয়, দেখুন।
lang: bn
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/bn/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: জোরালো ও দুর্বল মোল
- at: 554
  label: 'হাতুড়ি নেই: সাধারণ রিগ্রেশন'
- at: 568
  label: জোরে মারুন, ভুল কমে
- at: 592
  label: 'বেশি জোরে: underfitting'
- at: 623
  label: সেরা lambda খুঁজুন
questions:
- q: ridge regression-এ lambda কী?
  a: বড় coefficient-এর ওপর পেনাল্টির জোর। ০-তে সাধারণ রিগ্রেশন। বাড়লে coefficient শূন্যের দিকে ছোট হয়।
- q: ridge ও lasso-র পার্থক্য কী?
  a: ridge coefficient ছোট করে কিন্তু সাধারণত সব কলাম রাখে। lasso কিছুকে ঠিক শূন্য করতে পারে, তাই কলাম বাছাইও করে।
links:
- title: 'Trailhead: মডেল তৈরি করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
হাতুড়ি দিয়ে মোল মারার আর্কেড গেমটি ভাবুন। মডেলের প্রতিটি কলাম একটি মোল। জোরালো মোল আসল সংকেত বহন করে। দুর্বলটি শুধু নয়েজ।

সাধারণ রিগ্রেশন কোনো হাতুড়ি ব্যবহার করে না, তাই প্রতিটি মোল দাঁড়িয়ে থাকে, আর উদাহরণে টেস্ট ভুল ২৩৫। ridge regression সবগুলোকে মারে। জোরালোরা দাঁড়িয়ে থাকে, দুর্বলরা নেমে যায়।

হাতুড়ির আকারকে বলে **lambda**।

- ছোট lambda-ই ভুল অনেক কমায়।
- বড়টি coefficient-কে স্বাভাবিক আকারে নামায়।
- বিরাটটি সবকিছু চ্যাপ্টা করে। মডেল তখন আপনার কলাম উপেক্ষা করে, যাকে underfitting বলে।

সেরা মান মাঝামাঝি কোথাও। অনেক মান চেষ্টা করে প্রতিটির টেস্ট ভুল আঁকুন, সবচেয়ে নিচু পয়েন্টটি নিন। এই উদাহরণে তা ০.৮৪৪।

Einstein Discovery-তে আপনি lambda সেট করেন না। আপনার হয়ে বাছা হয়। এখন মডেল সেটিংসে অন্য অ্যালগরিদমও বাছা যায়, তবে ইউজারদের বোঝাতে রিগ্রেশনই এখনো সবচেয়ে সহজ।
