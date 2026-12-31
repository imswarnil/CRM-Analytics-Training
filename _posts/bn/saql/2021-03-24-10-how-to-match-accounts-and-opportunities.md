---
title: অপরচুনিটিহীন অ্যাকাউন্ট SAQL-এ মিলিয়ে খুঁজুন
description: কোন অ্যাকাউন্টের অপরচুনিটি নেই? left cogroup দিয়ে অ্যাকাউন্ট ও অপরচুনিটি মেলান। সঙ্গীহীন অ্যাকাউন্টে খালি মান দেখা যায়।
lang: bn
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: মিলিয়ে ফাঁক দেখুন
icon: unplug
permalink: "/bn/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: কী নেই তা নিয়ে প্রশ্ন
- at: 40
  label: রেসিপি না কোয়েরি?
- at: 77
  label: দুটি কোয়েরি প্রস্তুত করুন
- at: 134
  label: ডেটাসেট ও ফিল্ড নাম যাচাই করুন
- at: 221
  label: left cogroup লিখুন
- at: 262
  label: খালি মান পড়ুন
questions:
- q: অপরচুনিটিহীন অ্যাকাউন্ট কখন SAQL নয়, রেসিপিতে খুঁজবেন?
  a: যখন ডেটাসেট খুব বড় বা অনেক ড্যাশবোর্ডে উত্তরটি লাগে। রেসিপি একবার হিসাব করে, আর ড্যাশবোর্ড শুধু ফ্ল্যাগে ফিল্টার করে।
- q: এই cogroup-এ অ্যাকাউন্ট কেন বাঁ দিকে থাকতে হবে?
  a: left cogroup প্রথম stream-এর সব গ্রুপ রাখে। মিল না থাকলেও অ্যাকাউন্টগুলোই আপনি রাখতে চান।
snippets:
- title: প্রতিটি অ্যাকাউন্ট, তার মিলসহ
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'SAQL গাইড: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"অপরচুনিটিহীন সব অ্যাকাউন্ট দেখান" একটি সাধারণ অনুরোধ, আর কঠিন, কারণ আপনি এমন রেকর্ড চাইছেন যা নেই। অপরচুনিটিতে বানানো সাধারণ চার্ট সেগুলো দেখাতে পারে না।

ধারণাটি হলো দুটি তালিকা মিলিয়ে ফাঁক দেখা:

1. ড্যাশবোর্ডে অ্যাকাউন্টে একটি আর অপরচুনিটিতে একটি কোয়েরি রাখুন, দুটোই অ্যাকাউন্ট নাম ধরে।
2. SAQL-এ দুই ডেটাসেটই load করুন।
3. `left`-সহ `cogroup` ব্যবহার করুন, যাতে মিল থাকুক বা না থাকুক প্রতিটি অ্যাকাউন্ট থাকে।
4. দুই দিকের অ্যাকাউন্ট নাম ও একটি কাউন্ট দেখান।

ডিল থাকা অ্যাকাউন্টের দুই কলামেই নাম থাকে। অন্যগুলোর দ্বিতীয়টিতে null। সেগুলোই আপনি খুঁজছেন।

চালানোর আগে নাম যাচাই করুন। এক অর্গে `opportunity` ও `opportunities` দুটোই থাকতে পারে, আর অ্যাকাউন্ট ফিল্ডের নাম `Account.Name` বা `AccountId.Name` হতে পারে।

কোটি কোটি রো থাকলে প্রতি পেজ লোডে না করে রেসিপিতে করুন।
