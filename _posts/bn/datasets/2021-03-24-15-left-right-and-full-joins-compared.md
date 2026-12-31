---
title: left, right ও full outer join-এর তুলনা
nav: Left, right, full join
description: একই চার অপরচুনিটি ও তিন কেসে left, right ও full outer join-এ কোন রেকর্ড থাকে ও কোনগুলো পুনরাবৃত্ত হয়, দেখুন।
lang: bn
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/bn/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: Left join বাঁ দিক রাখে
- at: 1248
  label: মিল তবু পুনরাবৃত্ত হয়
- at: 1278
  label: অন্য দিক থেকে right join
- at: 1310
  label: Full outer join সব রাখে
- at: 1351
  label: চার্টে বাড়তি কাজ
questions:
- q: left join ও full outer join-এর পার্থক্য কী?
  a: left join বাঁয়ের সব রো আর ডানের শুধু মিলে যাওয়াগুলো রাখে। full outer join ডানের মিলহীন রোগুলোও রাখে।
- q: left join কি বাঁ টেবিলের চেয়ে বেশি রো ফেরত দিতে পারে?
  a: হ্যাঁ। বাঁয়ের একটি কি ডানে কয়েকটি রোর সঙ্গে মিললে, বাঁ রোটি প্রতি মিলে একবার করে আসে।
links:
- title: 'Ateko: CRM Analytics-এ join-এর বিগিনার গাইড'
  url: https://cloudkettle.com/?p=17023
---
এই তিন জয়েন টাইপের পার্থক্য কোন মিলহীন রেকর্ড রাখে তাতে। স্যাম্পল আগের মতো: চার অপরচুনিটি, তিন কেস, শুধু অ্যাকাউন্ট ১ দুই দিকে।

- **Left join**: চারটি অপরচুনিটিই থাকে। অ্যাকাউন্ট ১-এর দুটি তাদের দুই কেসের জন্য দুবার আসে, তাই ছয় রো। কেসহীন দুটির কেস ফিল্ড খালি।
- **Right join**: তিনটি কেসই থাকে। পাঁচ রো: চারটি জোড়া ও অপরচুনিটিহীন কেসটি।
- **Full outer join**: কিছু হারায় না। সাত রো: চারটি জোড়া, কেসহীন দুটি অপরচুনিটি ও অপরচুনিটিহীন একটি কেস।

দুটি ইনপুট অদলবদল করলে right join আর left join একই। অনেক টিম শুধু left join ব্যবহার করে, কারণ পড়া সহজ।

"সব রেকর্ড রাখে" মানে "প্রতিটি রেকর্ড একবার রাখে" নয়। প্রতিটি ভার্সনে অ্যাকাউন্ট ১-এর জোড়াগুলো পুনরাবৃত্ত, তাই amount-এর সাধারণ যোগফল বেশি আসে। যিনি চার্ট বানান তাঁকে তা জানতে হবে।
