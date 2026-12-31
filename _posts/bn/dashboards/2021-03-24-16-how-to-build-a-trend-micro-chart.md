---
title: predictive line-সহ ট্রেন্ড micro chart বানান
nav: প্রজেকশনসহ ট্রেন্ড
description: মাস অনুযায়ী won ডিলের ছোট timeline বানান, শুধু রেখা রাখুন, predictive line দিয়ে অতীত ফল ও ভবিষ্যৎ তারিখ আলাদা করুন।
lang: bn
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/bn/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: ওপরের ছোট চার্ট
- at: 924
  label: Shift অন্য উইজেট সরিয়ে দেয়
- at: 949
  label: বছর ও মাস ধরে গ্রুপ
- at: 974
  label: শুধু won অপরচুনিটি রাখুন
- at: 989
  label: timeline চার্ট বাছুন
- at: 1018
  label: অ্যাক্সিস ও শিরোনাম সরান
- at: 1042
  label: predictive line যোগ করুন
questions:
- q: timeline চার্টের predictive line কি forecast হিসাব করে?
  a: না। কোন তারিখ থেকে মান ভবিষ্যৎ হিসেবে আঁকা হবে শুধু তা চিহ্নিত করে। forecast হিসাবে SAQL-এর timeseries স্টেটমেন্ট ব্যবহার করুন।
- q: micro chart-এ কী থাকে?
  a: একটি মেজার ও তার দিক। অ্যাক্সিস, legend ও গ্রিড লাইন বাদ দিন, আর বিস্তারিত ড্যাশবোর্ডে লিংক দিন।
snippets:
- title: মাস অনুযায়ী won অপরচুনিটি
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: SAQL-এ timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
micro chart হলো দিকের ছোট ছবি।

1. পেজের ওপরে একটি চার্ট টেনে আনুন। জায়গা ভরা থাকলে টানার সময় **Shift** ধরে রাখুন, অন্য উইজেট সরে যাবে।
2. রো গুনে ক্লোজ ডেট ধরে, বছর ও মাসে গ্রুপ করুন।
3. won অপরচুনিটিতে ফিল্টার করুন।
4. timeline চার্ট বাছুন। এটি গ্রুপকে আসল তারিখ ধরে, তাই মাস ঠিকভাবে দেখায়।
5. Done চাপুন। তারপর অ্যাক্সিস শিরোনাম ও y-axis-এর সবকিছু সরান।

**predictive line** x-axis সেটিংসে। এটি একটি তারিখ নেয়, ডিফল্টে আজ, আর তার পরের মান ভিন্নভাবে আঁকে। এখানে কিছু হিসাব হয় না। চার্ট শুধু দেখায় পরের পয়েন্টগুলো এখনো চূড়ান্ত নয়, যেমন ভবিষ্যতের ক্লোজ ডেটওয়ালা ডিল।

চালু করে কোনো বদল না দেখলে তারিখটি আপনার ডেটার বাইরে। ভিডিওতে ডেটা পুরোনো, তাই তারিখ পিছিয়ে দেওয়া হয়েছে।
