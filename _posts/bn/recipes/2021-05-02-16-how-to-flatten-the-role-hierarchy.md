---
title: রেসিপিতে রোল হায়ারার্কি flatten
nav: রোল flatten
description: UserRole-এ Flatten ট্রান্সফরমেশনে প্রতি রোলের ওপরের সব রোল তালিকা করুন। দুটি নতুন কলাম ও রেকর্ডটি নিজে রাখার প্রভাব জানুন।
lang: bn
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/bn/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: প্যারেন্ট থেকে পূর্ণ পথ
- at: 88
  label: User Role অবজেক্ট লোড
- at: 127
  label: Flatten বাছুন
- at: 153
  label: রেকর্ড ID রাখবেন কি না
- at: 178
  label: দুটি নতুন কলামের নাম দিন
- at: 240
  label: প্রিভিউ যা দেখায়
questions:
- q: Flatten দুটি কলাম দেয়। পার্থক্য কী?
  a: Hierarchy Nodes হলো প্রতি পূর্বসূরির একটি ID-র multi-value ফিল্ড, security predicate সেটি ব্যবহার করে। Hierarchy Path হলো স্ল্যাশসহ সাধারণ টেক্সট, মানুষের পড়ার জন্য।
- q: flatten করা রোল হায়ারার্কিতে রেকর্ড ID রাখলে কী বদলায়?
  a: তখন প্রতিটি রোল নিজের তালিকার অংশ। সেই তালিকায় predicate থাকলে একই রোলের মানুষ একে অপরের রেকর্ড দেখতে পান।
links:
- title: 'Salesforce Blogger: রেসিপিতে অ্যাকাউন্ট হায়ারার্কি flatten'
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
রোল C রিপোর্ট করে B-কে, আর B করে A-কে। Salesforce শুধু সরাসরি প্যারেন্ট রাখে। নিরাপত্তার পুরো শৃঙ্খল লাগে, যাতে A ও B দুজনই C-র জিনিস দেখতে পারেন।

1. রেসিপি তৈরি করে **User Role** অবজেক্ট লোড করুন। তিনটি ফিল্ড লাগে: ID, নাম ও প্যারেন্ট রোল ID। তালিকায় না থাকলে আগে ডেটা সিঙ্কে যোগ করুন।
2. Transform নোড যোগ করে রোল **ID** কলাম সিলেক্ট করুন।
3. **Flatten**-এ ক্লিক করে প্যারেন্ট কলাম হিসেবে প্যারেন্ট রোল ID বাছুন।
4. রোলের নিজের ID তালিকায় থাকবে কি না ঠিক করুন।
5. দুটি নতুন কলামের নাম দিয়ে Apply-তে ক্লিক করুন।

একটি কলাম multi-value তালিকা। অন্যটি স্ল্যাশসহ টেক্সট হিসেবে একই শৃঙ্খল। প্রিভিউ তালিকায় মাত্র একটি ID দেখাতে পারে। যাচাইয়ে পথটি পড়ুন।

ID-র কলাম ইউজারকে বিভ্রান্ত করে, তাই লুকাতে system field চিহ্নিত করুন।

parent অ্যাকাউন্ট বা নিজের প্যারেন্ট দেখানো যেকোনো অবজেক্টে একই ধাপ।
