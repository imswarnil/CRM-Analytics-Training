---
title: 'SAQL cogroup: inner, left, right নাকি full?'
description: কিছু মাসে ডিল আছে কেস নেই, কিছুতে শুধু কেস। সঠিক cogroup বাছুন এবং coalesce দিন, যাতে কোনো মাস নাম বা মান না হারায়।
lang: bn
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right বা full
icon: git-compare
permalink: "/bn/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: বছর ও মাসে মেলান
- at: 1754
  label: অনুপস্থিত মাসের উদাহরণ
- at: 1793
  label: full সব মাস রাখে
- at: 1824
  label: যে তারিখ project করেন সেটিই ঠিক করে
- at: 1884
  label: চালিয়ে combo চার্ট নিন
- at: 1946
  label: দুটি চার্টই যথেষ্ট হতে পারে
questions:
- q: left, right বা full ছাড়া cogroup থেকে কী পান?
  a: inner cogroup। শুধু দুই stream-এই থাকা গ্রুপ থাকে, বাকিগুলো বাদ যায়।
- q: full cogroup-এর পর কিছু রোর মাস নেই। কেন?
  a: আপনি এক stream থেকে মাস project করেছেন, আর ওই গ্রুপগুলো শুধু অন্যটিতে আছে। যে stream-এ আছে সেখান থেকে মাস নিতে coalesce ব্যবহার করুন।
snippets:
- title: দুই দিকের সব মাস রাখুন
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'SAQL গাইড: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
দুটি ডেটাসেটে কদাচিৎ একই মাসগুলো থাকে। ভাবুন ডিল আছে জানুয়ারি থেকে এপ্রিলে আর কেস মার্চ থেকে জুনে। প্রথম ফিল্ডের পরের শব্দটি ঠিক করে কী রাখবেন:

- কিছু না: শুধু মার্চ ও এপ্রিল, যে মাস দুটোতেই আছে
- **left**: প্রথম ডেটাসেটের সব মাস
- **right**: দ্বিতীয় ডেটাসেটের সব মাস
- **full**: ছয় মাসই

তারপর আসে দ্বিতীয় পছন্দ যা মানুষ ভুলে যান: কোন তারিখ দেখাবেন। উদাহরণে `full` ব্যবহার হয়েছে কিন্তু মাস নেওয়া হয়েছে শুধু অপরচুনিটি থেকে। যেসব মাসে শুধু কেস, তাদের তখন নিজের তারিখ থাকে না। অক্ষে ছয়টিই চাইলে `coalesce` দিয়ে যেকোনো দিক থেকে মাস নিন।

অনুপস্থিত যোগফল null। শূন্যই সৎ উত্তর হলে সেখানেও `coalesce` দিন।

আদৌ একটি চার্ট কি লাগে? ওপর-নিচে দুটি চার্ট একই গল্প বলে, SAQL লাগে না, আর প্রতিটির নিজস্ব ফিল্টার থাকতে পারে।
