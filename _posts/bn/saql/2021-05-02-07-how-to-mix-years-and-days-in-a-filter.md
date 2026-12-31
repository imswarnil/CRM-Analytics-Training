---
title: ডেট ফিল্টারে বছর ও দিন মেশান
description: রিলেটিভ ডেট ফিল্টার দুই প্রান্তে একই ইউনিট নেয়। বছরের শুরু থেকে আজের কিছু দিন আগে পর্যন্ত যেতে ড্যাশবোর্ড JSON-এ এডিট করুন।
lang: bn
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: ডেট ইউনিট মেশান
icon: calendar-cog
permalink: "/bn/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: ডেট ফিল্টারে কী আছে
- at: 1310
  label: যে রেঞ্জ এটি বানাতে পারে না
- at: 1340
  label: কাছাকাছি একটি ফিল্টার বানান
- at: 1356
  label: JSON-এ সংখ্যা বদলান
- at: 1398
  label: নিজের তারিখ দিয়ে পরীক্ষা করুন
questions:
- q: রিলেটিভ ডেট ফিল্টারে ["year", 0] ও ["day", -30] মানে কী?
  a: প্রথমটি চলতি বছর, দ্বিতীয়টি ৩০ দিন আগের দিন। শূন্য মানে চলতি সময়কাল, মাইনাস চিহ্ন পেছনে আর প্লাস সামনে যায়।
- q: ডেট ইউনিট মেশানোর একমাত্র উপায় কি JSON এডিট করা?
  a: না। SAQL-এ "current year" থেকে "30 days ago" পর্যন্ত রেঞ্জ লেখা যায়। JSON বদল কোয়েরিকে compact ফর্মে রাখে।
snippets:
- title: JSON ফিল্টারের দুটি জোড়া
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: SAQL-এ একই রেঞ্জ
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'SAQL গাইড: সময়-ভিত্তিক ফিল্টারিং'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
ফিল্টার উইন্ডোর রিলেটিভ ডেটে দুই প্রান্ত সাধারণত একই ইউনিট নেয়: বছর থেকে বছর, কোয়ার্টার থেকে কোয়ার্টার। একমাত্র ব্যতিক্রম আজ শেষ হওয়া রেঞ্জ। "এ বছরের শুরু থেকে ৩০ দিন আগে পর্যন্ত" বাছা যায় না।

কোয়েরি নতুন করে না লিখেও এটি পাওয়া যায়:

1. একটি কোয়েরি বানিয়ে সবচেয়ে কাছের ফিল্টার বেছে নিন, current year to date।
2. কোয়েরির এমন নাম দিন যা আবার খুঁজে পাবেন।
3. ড্যাশবোর্ড JSON খুলে নামটি সার্চ করুন।
4. ফিল্টারে দুটি জোড়া দেখবেন, প্রতিটিতে একটি ইউনিট ও একটি সংখ্যা। শূন্য মানে চলতিটি।
5. দ্বিতীয় সংখ্যাটি -৩০ করুন, বা ইউনিট কোয়ার্টার বা মাস করুন।
6. Done বেছে চার্ট দেখুন।

ফাঁকা চার্ট মানেই সবসময় ভুল নয়। প্র্যাকটিস অর্গের ডেটা পুরোনো হতে পারে, তখন কোনো রেকর্ড রেঞ্জে পড়ে না। এরর খোঁজার আগে চওড়া রেঞ্জ দিয়ে দেখুন।
