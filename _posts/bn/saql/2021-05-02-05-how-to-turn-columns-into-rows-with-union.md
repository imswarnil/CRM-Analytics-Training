---
title: 'SAQL union: দুই কলামকে রো বানান'
description: প্রতি বছরের একই ফিল্ড নামে একটি করে stream বানিয়ে union দিয়ে জুড়ুন। ফলে বছরের কলাম পান, যা যেকোনো চার্টে কাজ করে।
lang: bn
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: union দিয়ে রো জোড়া
icon: rows-3
permalink: "/bn/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: কোয়েরি কীভাবে গড়া
- at: 804
  label: stream ও limit
- at: 846
  label: 'প্রথম stream: গত বছর'
- at: 915
  label: প্রতিটি বদলের পর চালান
- at: 952
  label: 'দ্বিতীয় stream: এ বছর'
- at: 993
  label: union দিয়ে জুড়ুন
- at: 1053
  label: চার্টে ফিরুন
questions:
- q: SAQL-এ union কী করে?
  a: দুই বা বেশি stream-এর রো একটির নিচে আরেকটি বসায়। stream-গুলোর ফিল্ড নাম ও গঠন একই হতে হবে।
- q: SAQL কোয়েরি কোন stream দেখায়?
  a: শেষেরটি। ওপরের stream-গুলো শুধু মাঝের ধাপ, যা কোয়েরি অংশ ধরে পরীক্ষা করতে সাহায্য করে।
- q: union ও cogroup-এর পার্থক্য কী?
  a: union রোর নিচে রো যোগ করে। cogroup একটি কমন ফিল্ডে দুই stream-এর গ্রুপ মেলায় এবং তাদের মান পাশাপাশি রাখে।
snippets:
- title: দুটি stream, একটি ফল
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'SAQL গাইড: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
কোয়েরি এখনই গত বছর ও এ বছরসহ একটি রো ফেরত দেয়। এবার প্রতি বছরের একটি ছোট stream বানান।

1. প্রথম stream গত বছর নেয়। বছরের জন্য একটি টেক্সট ফিল্ড ও অ্যামাউন্টের একটি ফিল্ড বানায়।
2. দ্বিতীয় stream এ বছরের জন্য একই কাজ করে, হুবহু একই দুটি ফিল্ড নামে।
3. `union` একটিকে অন্যটির নিচে বসায়।
4. শেষের limit চূড়ান্ত stream-এর ওপর কাজ করে।

টেক্সট মান ডাবল কোটে, ফিল্ড নাম সিঙ্গেল কোটে। গুলিয়ে ফেললে এরর আসে।

প্রতিটি নতুন লাইনের পর কোয়েরি চালান। SAQL শুধু শেষ stream দেখায়, তাই বানাতে বানাতে প্রতিটি অংশ দেখেন। ভিডিওতে limit লাইনে ভুল stream নাম পুরোনো ফল ফেরত আনে। কোনো বদলে কিছু না হলে আগে এটি দেখুন।

Done বাছার আগে টেবিল থেকে আবার চার্ট টাইপে যান। পরে ফিল্টার বদলাতে হলে SAQL টেক্সটেই করতে হবে।
