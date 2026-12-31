---
title: অপরচুনিটিহীন অ্যাকাউন্টের তালিকা SAQL-এ
description: মেলানো তালিকাকে is null-এ ফিল্টার করুন, সাহায্যকারী কলাম সরান ও ফল যাচাই করুন। আজ anti join কম লাইনে একই তালিকা দেয়।
lang: bn
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: শুধু ফাঁকগুলো রাখুন
icon: filter-x
permalink: "/bn/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: is null দিয়ে ফিল্টার
- at: 335
  label: বা শূন্য কাউন্টে ফিল্টার
- at: 364
  label: সাহায্যকারী কলাম সরান
- at: 414
  label: ড্যাশবোর্ডে রাখুন
- at: 444
  label: অন্য তালিকার সঙ্গে তুলনা করুন
questions:
- q: SAQL-এ anti join কী করে?
  a: প্রথম stream-এর সেই রোগুলো ফেরত দেয় যাদের দ্বিতীয়টিতে মিল নেই। semi join উল্টো, শুধু মিল থাকা রো ফেরত দেয়।
- q: খালি অ্যাকাউন্ট নামের ফিল্টার foreach-এর আগে কেন আসতে পারে না?
  a: null আসে শুধু দুই stream মেলানো ও project হওয়ার পর। তার আগে ফিল্টার করার মতো এমন কলাম নেই।
- q: SAQL-এ খালি মান কীভাবে পরীক্ষা করবেন?
  a: is null ও is not null দিয়ে। == দিয়ে তুলনা কাজ করে না, কারণ null-এর তুলনা হয় না।
snippets:
- title: ভিডিওর উপায়
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'আজকের ছোট উপায়: anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'SAQL গাইড: semi ও anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
মেলানো তালিকায় অপরচুনিটিহীন প্রতিটি অ্যাকাউন্টের একটি null আছে। দুটি লাইনে কাজ শেষ।

1. তৈরি রোগুলো `is null` দিয়ে **ফিল্টার** করুন। শুধু মিলহীন অ্যাকাউন্ট থাকে।
2. সাহায্যকারী কলাম ছাড়া **আবার project** করুন। পরীক্ষার জন্য এটি লেগেছিল, কিন্তু এখন প্রতিটি রোতে খালি।

অপরচুনিটি গুনে সেই কাউন্ট শূন্য যেখানে, সেই রোগুলো রাখাও যায়। যেটি পড়তে সহজ লাগে সেটি নিন।

তারপর উত্তর যাচাই করুন। পাশে অপরচুনিটি থাকা অ্যাকাউন্টের দ্বিতীয় চার্ট রাখুন। কোনো নাম দুটোতে থাকা উচিত নয়। এক মিনিট লাগে, আর ভুল ফিল্ড নাম ধরা পড়ে, যা নইলে প্রতিটি অ্যাকাউন্ট তালিকায় রাখত।

SAQL-এ এখন একটি ছোট উপায় আছে যা ভিডিওতে নেই: `anti`-সহ `join`। এটি প্রথম stream-এর দ্বিতীয়টিতে সঙ্গীহীন রোগুলো ফেরত দেয়। রেকর্ড ID-তে ব্যবহার করুন, কারণ দুটি অ্যাকাউন্টের নাম একই হতে পারে।
