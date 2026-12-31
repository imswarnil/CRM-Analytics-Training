---
title: রেসিপিতে পরিবর্তনকে up বা down লেবেল
nav: বাড়ল না কমল
description: আগের রোর সঙ্গে মান তুলনা করে Up, Down বা No change লেবেল দিন, আর তুলনার কিছু না থাকা প্রথম রো সামলান।
lang: bn
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/bn/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: আগের রো থেকে পার্থক্য
- at: 966
  label: up বা down-এর case
- at: 1019
  label: ফিল্ড নামের ভুল ঠিক করুন
- at: 1032
  label: null ভুল লেবেল পায়
- at: 1044
  label: আগে null যাচাই করুন
- at: 1081
  label: আউটপুট যোগ করে চালান
questions:
- q: case স্টেটমেন্টে null যাচাই আগে আসতে হয় কেন?
  a: প্রথম সত্য শর্ত জেতে, আর null-এর সঙ্গে তুলনা কখনো সত্য নয়। যাচাই ছাড়া সেই রো else-এ পড়ে ভুল লেবেল পায়।
- q: শেষ স্ন্যাপশটের পর অ্যামাউন্ট কমা অপরচুনিটি কীভাবে খুঁজবেন?
  a: প্রতিটি অ্যামাউন্টকে অপরচুনিটি ধরে partition ও তারিখে সাজানো amount-এর lag-এর সঙ্গে তুলনা করুন। ফল ফিল্ডে রেখে ফিল্টার করুন।
snippets:
- title: পরিবর্তনে লেবেল (Multiple row formula চালু)
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
আগের রো পড়তে পারলে বলতে পারেন কী ঘটল: অ্যামাউন্ট বাড়ল না কমল?

আবার একই partition ও ক্রমে **Multiple row formula** ব্যবহার করুন। এই ক্রমে পরীক্ষাসহ একটি `case` লিখুন:

1. আগে রো নেই: "N/A"।
2. বর্তমান অ্যামাউন্ট বেশি: "Up"।
3. বর্তমান অ্যামাউন্ট কম: "Down"।
4. বাকি সব: "No change"।

null যাচাই প্রথমে থাকতে হবে। ভিডিও শুরুতে বাদ দেয়, আর প্রতি ডিলের প্রথম রো তুলনার কিছু না থাকলেও লেবেল পায়।

দিকের ব্যাপারেও সাবধান। স্ক্রিনের ফর্মুলা আগের অ্যামাউন্ট থেকে বর্তমানটি বিয়োগ করে। শূন্যের নিচে হলে অ্যামাউন্ট **বেড়েছে**, কিন্তু ভিডিও down লেবেল দেয়। স্নিপেটের মতো দুটি মান সরাসরি তুলনা করলে ভুল করা কঠিন।

এখানে ফর্মুলার ফিল্ড নাম case sensitive, তাই "Amount"-এর জায়গায় "amount" এরর দিয়েছিল। তালিকা থেকে নাম বাছুন।

চালানোর আগে হাতে তিনটি রো যাচাই করুন।
