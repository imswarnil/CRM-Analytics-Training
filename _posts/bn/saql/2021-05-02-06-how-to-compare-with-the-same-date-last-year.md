---
title: SAQL-এ Year to date বনাম গত বছরের একই তারিখ
description: এ বছরের এ পর্যন্তকে গত বছরের একই দিনগুলোর সঙ্গে তুলনা করুন। ডিজাইনার দুটি ডেট ফিল্টার লিখুক, SAQL-এ একটি শেষ তারিখ বদলান।
lang: bn
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: গত বছরের একই তারিখ
icon: calendar-check
permalink: "/bn/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: ফিল্টারের পেছনের প্রশ্ন
- at: 1136
  label: কম্পেয়ার টেবিলে দুটি কলাম
- at: 1165
  label: এ বছর এ পর্যন্ত
- at: 1181
  label: গত বছরের জন্য ক্লোন করুন
- at: 1216
  label: SAQL-এ শেষ তারিখ বদলান
questions:
- q: year to date-কে পুরো গত বছরের সঙ্গে তুলনা করা কেন বিভ্রান্তিকর?
  a: গত বছরে বারো মাস আর এ বছরে তার কয়েকটি মাত্র। সেলস বাড়লেও পড়ছে বলে মনে হয়।
- q: SAQL-এ গত বছরকে একই দিন পর্যন্ত কীভাবে লিখবেন?
  a: '"1 year ago" থেকে "current day - 1 year" পর্যন্ত রেঞ্জ নিন। প্রথম অংশ মানে আগের ক্যালেন্ডার বছরের শুরু।'
snippets:
- title: এ বছর এ পর্যন্ত ও গত বছরের একই দিনগুলো
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'SAQL গাইড: সময়-ভিত্তিক ফিল্টারিং'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"আমরা কি গত বছরের চেয়ে এগিয়ে?" প্রশ্নটি ন্যায্য শুধু যদি দুই দিকে সমান সংখ্যক দিন থাকে। ডেট ফিল্টার আজ পর্যন্ত এ বছর দিতে পারে, কিন্তু গত বছরের একই অংশের জন্য একটি ছোট বদল লাগে।

1. কম্পেয়ার টেবিলে amount-এর যোগফল দিয়ে শুরু করুন।
2. প্রথম কলামকে close date দিয়ে ফিল্টার করুন, চলতি বছর থেকে আজ পর্যন্ত।
3. ক্লোন করে কপির ফিল্টার আগের বছরে দিন। এটি শুধু একটি নমুনা।
4. দুটি কলামে স্পষ্ট নাম দিন।
5. SAQL খুলে দ্বিতীয় ডেট রেঞ্জ দেখুন। সেটি "1 year ago" থেকে "1 year ago" পর্যন্ত, অর্থাৎ পুরো গত বছর।
6. শেষটি বদলে `current day - 1 year` করে কোয়েরি চালান।

রিলেটিভ ডেট নিজে থেকেই সরে, তাই চার্ট কালও ঠিক থাকে।

এই রেঞ্জগুলোতে "1 year ago" মানে পুরো ক্যালেন্ডার বছর। `current day - 1 year` দিলে ঠিক দিনটি পান।
