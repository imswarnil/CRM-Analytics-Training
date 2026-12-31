---
title: 'asDateRange: SAQL-এ তারিখ রেঞ্জ বাইন্ড'
description: toggle-এ নিজস্ব তারিখ পছন্দ দিন, asDateRange দিয়ে শুরু-শেষ SAQL কোয়েরিতে পাঠান, date উইজেটে না থাকা রেঞ্জের জন্য।
lang: bn
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: তারিখ রেঞ্জ
icon: calendar-clock
permalink: "/bn/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: ফিল্টারে date part মেশান
- at: 1049
  label: টেক্সট উইজেটে তারিখ দেখান
- at: 1079
  label: তারিখ রেঞ্জসহ কাস্টম কোয়েরি
- at: 1107
  label: শেখার আরও উদাহরণ
questions:
- q: asDateRange-এর ইনপুট কী লাগে?
  a: তালিকায় শুরু ও শেষ। current year ও current day-এর মতো relative বা স্থির তারিখ হতে পারে। একটি null হলে সেই দিকে রেঞ্জ খোলা থাকে।
- q: ইনপুট null হলে asDateRange কী করে?
  a: সব তারিখ গ্রহণ করা শর্ত লেখে, তাই কোয়েরি ফিল্টার হয় না।
snippets:
- title: শুরু ও শেষসহ পছন্দ
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: SAQL কোয়েরিতে ফিল্টার
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: তারিখ রেঞ্জ ফিল্টার
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
date উইজেট বেশিরভাগ দরকার মেটায়। কখনো ইউজার নিজস্ব রেঞ্জের কয়েকটি বোতাম চান, যেমন "This year so far" ও "Next 30 days"।

কাস্টম কোয়েরি ও SAQL কোয়েরি দিয়ে বানান:

1. কাস্টম কোয়েরিতে প্রতি পছন্দে লেবেল ও এক জোড়া মান দিন: শুরু ও শেষ।
2. toggle হিসেবে দেখান।
3. SAQL কোয়েরিতে `asDateRange` দিয়ে ফিল্টার বাইন্ড করুন। আর্গুমেন্ট হলো বছর, মাস ও দিন ফিল্ডে লেখা তারিখ।

রেঞ্জে প্রথম ও শেষ দিন থাকে। "আজ পর্যন্ত সব"-এর জন্য এক দিক খালি (`null`) রাখুন।

আগে দেখুন কাজটি ডেটায় থাকা উচিত কি না। কয়েকটি ড্যাশবোর্ডে একই বাকেট লাগলে রেসিপিতে ফিল্ড বানান। সাধারণ ফিল্টার বাকিটা করে, রক্ষণাবেক্ষণের বাইন্ডিং থাকে না।

টেক্সট উইজেটে date group দেখাতে tilde-সহ পূর্ণ ফিল্ড নাম দিয়ে `cell` ও `asString` ব্যবহার করুন।
