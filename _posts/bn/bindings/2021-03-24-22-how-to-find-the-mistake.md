---
title: 'বাইন্ডিং ডিবাগ: হারানো ব্র্যাকেট ও অন্য ভুল'
description: 'নতুন result বাইন্ডিং এরর দেয়। শান্তভাবে যাচাই করুন: কোয়েরি ID, ফিল্ড নাম, escape করা কোট ও প্রতিটি ব্র্যাকেট।'
lang: bn
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: ভুল খুঁজুন
icon: search
permalink: "/bn/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: প্রথম পরীক্ষা ব্যর্থ
- at: 511
  label: নাম যাচাই করুন
- at: 568
  label: হারানো ব্র্যাকেট খুঁজুন
- at: 601
  label: ফিল্টার কাজ করে
- at: 629
  label: প্রতি চার্টে যোগ করুন
- at: 655
  label: রো সংখ্যা ও গতিতে নজর
questions:
- q: বাইন্ডিং এরর দেখায়। কোন ক্রমে যাচাই করবেন?
  a: আগে কোয়েরি ID, তারপর ফিল্ড নাম, তারপর কোট ও ব্র্যাকেট, শেষে আকার প্রপার্টিতে মানায় কি না। কাজ করা বাইন্ডিংয়ের সঙ্গে তুলনা দ্রুততম পরীক্ষা।
- q: এক চার্টে result বাইন্ডিং দিলেন। অন্যগুলো সাড়া দেয় না কেন?
  a: বাইন্ডিং একটি কোয়েরির ভেতরের ফিল্টার। ক্লিক অনুসরণ করবে এমন প্রতি কোয়েরির নিজের কপি লাগে।
snippets:
- title: ভুল ও সমাধান
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: Interaction এরর
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
হাতে টাইপ করা বাইন্ডিং, আর উইজেট এরর দেখায়। সবার হয়। এলোমেলো না বদলে স্থির ক্রমে যাচাই করুন:

1. **কোয়েরি ID।** ফাইলে খুঁজুন। একমাত্র মিল আপনার বাইন্ডিং হলে ID ভুল।
2. **ফিল্ড নাম।** সোর্স কোয়েরির সঙ্গে তুলনা করুন, বড় হাতের অক্ষর ও ডটসহ।
3. **কোট।** JSON-এর ভেতরে প্রতিটিতে ব্যাকস্ল্যাশ লাগে।
4. **ব্র্যাকেট।** `column` ফাংশনের শেষে `.asObject()`-এর আগে একটি স্কোয়ার ও একটি গোল ব্র্যাকেট লাগে। এখানে একটি ছিল না।

ঠিক করার পর "Accessories"-এ ক্লিক করলে শুধু accessories-এর ডিল থাকা ইন্ডাস্ট্রি দেখায়।

শুধু একটি চার্টে কাজ করে। ক্লিক অনুসরণ করবে এমন প্রতি অপরচুনিটি কোয়েরিতে ফিল্টার কপি করুন।

বেশি যোগ করবেন না। প্রতি ক্লিকে আগে লুকানো কোয়েরি, তারপর চার্ট চলে, আর ইউজার সেই অপেক্ষা টের পান। একটি লুকানো কোয়েরি কয়েকটি চার্টে কাজ করতে পারে।
