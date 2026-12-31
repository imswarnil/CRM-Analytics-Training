---
title: SAQL case দিয়ে টেবিলে প্রতীক যোগ করুন
description: case এক্সপ্রেশন দিয়ে values table-এ সংখ্যার পাশে তীর বা ইমোজি বসান, আর তুলনার আগে coalesce দিয়ে খালি মান সামলান।
lang: bn
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: টেবিলে প্রতীক
icon: smile
permalink: "/bn/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: সহজে চোখ বোলানোর টেবিল
- at: 996
  label: coalesce ও case
- at: 1020
  label: values table-এর ওপর বানান
- at: 1048
  label: তৈরি টেবিল
questions:
- q: কোন SAQL স্টেটমেন্টে case ব্যবহার করা যায়?
  a: foreach-এ। filter, group বা order-এ যায় না। আগে case দিয়ে ফিল্ড বানান, তারপর পরের স্টেটমেন্টে সেটি ব্যবহার করুন।
- q: কোনো শর্ত সত্য না হলে এবং else না থাকলে case কী ফেরত দেয়?
  a: Null। else যোগ করুন, যাতে প্রতিটি রো একটি মান পায়।
snippets:
- title: প্রতীকসহ আকারের লেবেল
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'SAQL গাইড: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
সংখ্যার লম্বা টেবিলে চোখ বোলানো কঠিন। সংখ্যার পাশে ছোট একটি প্রতীক সঙ্গে সঙ্গে দেখায় কোথায় তাকাতে হবে।

ছবি লাগে না। SAQL যেকোনো অক্ষর টেক্সট হিসেবে লিখতে পারে, তীর ও ইমোজিসহ:

1. একটি কোয়েরি বানিয়ে দরকারি ফিল্ডসহ values table-এ যান।
2. SAQL মোড খুলুন।
3. `case` দিয়ে একটি ফিল্ড যোগ করুন। প্রতিটি `when` একটি শর্ত পরীক্ষা করে আর `then` প্রতীক দেয়।
4. `else` ও `end` দিয়ে শেষ করুন।
5. কোয়েরি চালান।

খালি সংখ্যায় নজর দিন। null-এর তুলনা হয় না, তাই রোটি `else`-এ পড়ে। খালি অ্যামাউন্টকে শূন্য ধরতে হলে আগে `coalesce`-এ মুড়ুন।

প্রতীকের সঙ্গে একটি শব্দ দিন, যেমন "High" বা "Low"। লাল-সবুজ আলাদা করতে পারেন না যাঁরা, শুধু রং তাঁদের সাহায্য করে না, আর টেক্সট এক্সপোর্ট করা ফাইলেও কাজ করে।

থ্রেশহোল্ড অনুযায়ী সাদা রঙের জন্য উইজেটের কন্ডিশনাল ফরম্যাটিং দ্রুত, আর SAQL লাগে না।
