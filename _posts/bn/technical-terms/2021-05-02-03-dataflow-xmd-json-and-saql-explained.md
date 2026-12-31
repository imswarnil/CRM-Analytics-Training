---
title: ডেটাফ্লো, XMD, ড্যাশবোর্ড JSON ও SAQL সহজ ভাষায়
nav: জানার মতো চারটি শব্দ
description: 'চারটি টেকনিক্যাল শব্দ: ডেটাফ্লো ও রেসিপি ডেটা প্রস্তুত করে, XMD ফিল্ডের চেহারা ঠিক করে, JSON ড্যাশবোর্ড বর্ণনা করে, SAQL হলো কোয়েরি।'
lang: bn
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/bn/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: প্রতিটি চার্ট একগুচ্ছ নির্দেশনা
- at: 251
  label: ডেটাফ্লো ও রেসিপি
- at: 266
  label: 'XMD: লেবেল, ফরম্যাট ও রং'
- at: 292
  label: ড্যাশবোর্ড JSON
- at: 306
  label: SAQL
questions:
- q: CRM Analytics-এ XMD কী?
  a: 'Extended metadata: ডেটাসেটের সঙ্গে জোড়া একটি JSON ফাইল, যাতে থাকে ফিল্ড লেবেল, নাম্বার ফরম্যাট, রং ও অ্যাকশন। এটি ডেটার চেহারা বদলায়, ডেটা নয়।'
- q: SAQL কী, আর কি জানতেই হবে?
  a: এটি লেন্স ও ড্যাশবোর্ডের পেছনের কোয়েরি ল্যাঙ্গুয়েজ। বিল্ডার আপনার হয়ে লিখে দেয়, তাই বিল্ডার পারে না এমন কোয়েরিতেই শুধু লাগে।
snippets:
- title: 'ছোট একটি SAQL কোয়েরি: স্টেজ অনুযায়ী amount'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: ড্যাশবোর্ড JSON পরিচিতি'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: XMD ফাইলের গঠন'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
চার্ট হলো কিছু নির্দেশনার ফল: কোন ডেটা, কোন ফিল্টার, কোন গ্রুপ, কোন মেজার, কোন চার্ট টাইপ, কোন রং। টেকনিক্যাল শব্দগুলো হলো সেই নির্দেশনা যেখানে থাকে সেই জায়গাগুলোর নাম।

- **ডেটাফ্লো ও রেসিপি** সোর্স থেকে ডেটা ডেটাসেটে আনে এবং পথে বদলায়।
- **XMD** (extended metadata) ডেটাসেটের অংশ। এতে থাকে লেবেল, নাম্বার ফরম্যাট, রং ও অ্যাকশন। একে রং-তুলি ভাবুন: চেহারা বদলায়, মান কখনো নয়।
- **ড্যাশবোর্ড JSON** হলো টেক্সট হিসেবে লেখা ড্যাশবোর্ড। এতে প্রতিটি কোয়েরি ও উইজেটের তালিকা থাকে, আর তারা একে অপরের ওপর কীভাবে প্রভাব ফেলে তা বলা থাকে।
- **SAQL** হলো কোয়েরি ল্যাঙ্গুয়েজ। ক্লিক করে চার্ট বানালে CRM Analytics আপনার হয়ে SAQL লেখে। ক্লিকে কাজ না হলে তবেই নিজে লেখেন।

প্রথম দুটি থাকে ডেটা স্তরে, শেষ দুটি ড্যাশবোর্ডে।

শুরুতে সহকর্মী কোনটির কথা বলছেন তা বুঝলেই চলে।
