---
title: SAQL cogroup দিয়ে এক চার্টে দুই ডেটাসেট দেখান
description: অপরচুনিটির অ্যামাউন্ট ও কেসের সংখ্যা এক চার্টে রাখুন। দুটি ডেটাসেট load করে cogroup দিয়ে বছর ও মাস ধরে মেলান।
lang: bn
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: দুই ডেটাসেট, এক চার্ট
icon: blend
permalink: "/bn/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: এক কোয়েরিতে দুই ডেটাসেট কেন লাগে
- at: 1480
  label: cogroup কী করে
- at: 1537
  label: ড্যাশবোর্ডে দুটি ডেটাসেটই
- at: 1578
  label: close মাস অনুযায়ী অপরচুনিটি
- at: 1628
  label: closed মাস অনুযায়ী কেস
- at: 1669
  label: টেক্সট বদলে নতুন কোয়েরি দিন
questions:
- q: SAQL-এ cogroup কী করে?
  a: একটি কমন ফিল্ডে দুই বা বেশি stream গ্রুপ করে, তারপর গ্রুপগুলো মেলায়। সবগুলোর মেজার একটি ফলাফলে ব্যবহার করতে পারেন।
- q: ডেটাবেস join থেকে cogroup কীভাবে আলাদা?
  a: join রোর সঙ্গে রো মেলায়। cogroup আগে প্রতিটি stream গ্রুপ করে তারপর গ্রুপ মেলায়, তাই যে ফিল্ডে গ্রুপ করেছেন সেগুলো আর অ্যাগ্রিগেটই project করতে পারেন।
- q: cogroup-এর ফিল্ডগুলোর নাম কি একই হতে হবে?
  a: না। ডেটা টাইপ ও ফিল্ডের সংখ্যা একই হতে হবে, নাম আলাদা হতে পারে।
snippets:
- title: মাস অনুযায়ী অ্যামাউন্ট ও কেস
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'SAQL গাইড: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
এক ড্যাশবোর্ডের দুটি চার্ট কোনো কোড ছাড়াই দুটি ডেটাসেট ব্যবহার করতে পারে। দুটোর মেজারসহ একটি চার্টের জন্য SAQL লাগে।

উদাহরণে প্রতি মাসের অপরচুনিটি অ্যামাউন্টের যোগফল ও কেসের সংখ্যা দেখানো হয়।

1. অপরচুনিটিতে একটি কোয়েরি বানান, close date, বছর ও মাস দিয়ে গ্রুপ করা।
2. কেসে একটি কোয়েরি বানান, একইভাবে গ্রুপ করা। কোনো কোয়েরি দুটোকে একসঙ্গে ব্যবহার করার আগে দুই ডেটাসেটই ড্যাশবোর্ডে থাকতে হবে।
3. একটি কোয়েরির SAQL খুলে টেক্সটটি যুক্ত ভার্সন দিয়ে বদলান।
4. চালিয়ে combo চার্ট বেছে নিন।

`cogroup` আগে প্রতিটি ডেটাসেট গ্রুপ করে, তারপর গ্রুপ মেলায়। যে ফিল্ডে গ্রুপ করেছেন সেগুলো ও যেকোনো যোগফল বা কাউন্ট দেখাতে পারেন। গ্রুপিংয়ে না থাকা ফিল্ড আর পাওয়া যায় না।

নামগুলো যাচাই করুন। অপরচুনিটিতে তারিখটি `CloseDate`, আর কেসে `ClosedDate`। একটি অক্ষরই ঠিক করে কোয়েরি চলবে কি না। `load`-এ ডেটাসেটের নাম হলো API নাম, লেবেল নয়।
