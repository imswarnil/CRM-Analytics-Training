---
title: Period Over Period পরিবর্তন কীভাবে দেখাবেন
description: 'কম্পেয়ার টেবিলে মাসওয়ারি পরিবর্তন হিসাব করুন: ক্লোন কলাম এডিট করুন, Period Over Period ফাংশন নিন ও শতাংশে দেখান।'
lang: bn
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: পিরিয়ড ওভার পিরিয়ড
icon: percent
permalink: "/bn/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: ক্লোন করা কলাম এডিট করুন
- at: 171
  label: সাধারণ ফর্মুলায় বড় হাতের অক্ষর
- at: 185
  label: সংখ্যা, তারিখ ও টেক্সটের ফাংশন
- at: 223
  label: তৈরি উইন্ডো ফাংশন
- at: 249
  label: period over period বেছে নিন
- at: 262
  label: কোন নাম্বার ফরম্যাট জেতে
questions:
- q: SAQL-এ window function কী করে?
  a: এটি গ্রুপ করা ফলাফলের রোগুলো জুড়ে হিসাব করে, যেমন রানিং টোটাল, র‍্যাংক বা আগের রো থেকে পরিবর্তন। এটি রো রেঞ্জ, পার্টিশন ও অর্ডারসহ over ক্লজ ব্যবহার করে।
- q: period over period কলামের প্রথম রো খালি কেন?
  a: তুলনা করার মতো আগের কোনো রো নেই, তাই ফল null। এটি লুকান, বা শূন্য সত্যিই সঠিক হলে coalesce দিয়ে বদলান।
- q: ডেটাসেট ফিল্ডে নাম্বার ফরম্যাট বদলালেন কিন্তু কম্পেয়ার টেবিল মানছে না। কেন?
  a: কম্পেয়ার টেবিলের কলামে সেট করা ফরম্যাট ডেটাসেট ফিল্ডের ফরম্যাটের ওপরে থাকে। কলামেই বদলান।
snippets:
- title: SAQL-এ মাস থেকে মাসে পরিবর্তন
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: সাধারণ কলাম ফর্মুলা
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
কলাম A-তে মাস অনুযায়ী amount-এর যোগফল আর B-তে তার ক্লোন আছে। এবার ক্লোনটিকে আগের মাস থেকে পরিবর্তনে রূপ দিন।

1. ক্লোন কলামের মেনু খুলে **Edit this Column** বেছে নিন।
2. একটি নাম দিন।
3. f(x) তালিকা খুলে **Period Over Period** বেছে নিন।
4. মেজার, month over month ও percentage change নিন।
5. পার্সেন্ট ফরম্যাট বেছে প্রয়োগ করুন।

একই প্যানেলে কলামের অক্ষর দিয়ে সাধারণ ফর্মুলাও নেওয়া হয়, যেমন A/B বা A-B। অক্ষরগুলো বড় হাতের হতে হবে। সংখ্যা, তারিখ ও টেক্সটের ফাংশনও আছে, আরও আছে তৈরি কিছু: রানিং টোটাল, গ্রুপে র‍্যাংক, গ্রুপের শতাংশ ও স্লাইডিং উইন্ডো।

এখানে সেট করা ফরম্যাট ডেটাসেট ফিল্ডের সঙ্গে সেভ করা ফরম্যাটের ওপরে থাকে, তাই ভুল দেখালে এখানেই বদলান।

প্রথম মাসে কোনো মান নেই। সেটাই ঠিক, কারণ এর আগে কোনো মাস নেই।
