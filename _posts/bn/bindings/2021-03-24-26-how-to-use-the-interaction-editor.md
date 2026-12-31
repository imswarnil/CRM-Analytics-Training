---
title: advanced editor-এ বাইন্ডিং বানান
description: 'advanced editor-কে বাইন্ডিং লিখতে দিন: সোর্স কোয়েরি, ডেটা ও ফরম্যাট বাছুন, চার্টে কপির আগে ফল যাচাই করুন।'
lang: bn
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: বাইন্ডিং এডিটর
icon: sliders-horizontal
permalink: "/bn/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: advanced editor খুলুন
- at: 738
  label: যা প্রতিস্থাপন করতে চাই
- at: 766
  label: সোর্স কোয়েরি বাছুন
- at: 822
  label: ডেটা নিন
- at: 865
  label: গ্রুপিংয়ে column মানায়
- at: 959
  label: selection ও asObject
questions:
- q: ড্যাশবোর্ড JSON-এর তুলনায় advanced editor কী যোগ করে?
  a: শুধু সিলেক্ট করা উইজেট ও তার কোয়েরি দেখায়। আপনার পছন্দ থেকে বাইন্ডিং বানায় ও ফেরত দেওয়া মান দেখায়, তাই সেভের আগে ভুল দেখেন।
- q: selection-এ বদলানোর আগে result দেখা কাজের কেন?
  a: result সোর্স যে সব মান দিতে পারে দেখায়, তাই কলাম ও আকার যাচাই করা যায়। তারপর আসল বাইন্ডিংয়ে selection করেন।
snippets:
- title: এডিটরের লেখা groups-এর বাইন্ডিং
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: ডেটা serialization ফাংশন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
পুরো ড্যাশবোর্ড ফাইল আর খুঁজতে হয় না। চার্ট সিলেক্ট করে **Advanced Editor** খুলুন। উইজেট ও তার কোয়েরি, দুটি ছোট অংশ দেখায়, আর আপনার হয়ে বাইন্ডিং বানাতে পারে।

1. **Create Interaction** বাছুন।
2. সোর্স কোয়েরি নিন। প্রিভিউ তার রো দেখায়, তাই সঠিকটি কি না যাচাই করা যায়।
3. ডেটার ধরন বাছুন: cell, column বা row। গ্রুপিংয়ে column নিন, কারণ প্রপার্টি তালিকা।
4. ফিল্ড বাছুন, এখানে `group_by`।
5. ইউজার ক্লিক করবেন বলে সোর্স selection দিন।
6. ফরম্যাট object দিন।

প্রতি ধাপে বাইন্ডিং ও ফেরত দেওয়া মান দেখেন। কোয়েরি কী দেয় দেখতে result দিয়ে শুরু করুন, শেষে selection করুন।

প্রিভিউ সাহায্যের জন্য, সিদ্ধান্তের জন্য নয়। ভিডিওতে string-এর ডাবল কোট দেখায় না, তাই যে প্রপার্টি বদলাচ্ছেন তার সঙ্গে সিনট্যাক্স তুলনা করুন।
