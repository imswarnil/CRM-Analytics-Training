---
title: বাইন্ডিংয়ে coalesce ও flatten
description: কিছু সিলেক্ট না থাকলে coalesce দিয়ে কোয়েরি ফলে ফিরুন, আর flatten দিয়ে row-এর তালিকার তালিকা ফিল্টারের সাধারণ তালিকা করুন।
lang: bn
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce ও flatten
icon: combine
permalink: "/bn/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: fallback হিসেবে result-সহ coalesce
- at: 1077
  label: খালি অংশ কীভাবে বদলায়
- at: 1096
  label: flatten ও row একসঙ্গে
- at: 1133
  label: column দিয়ে একই ফল
questions:
- q: coalesce কি কোয়েরি ফলকে default হিসেবে ব্যবহার করতে পারে?
  a: হ্যাঁ। আগে selection ও দ্বিতীয়ে .result থেকে মান দিন। কেউ ক্লিকের আগেই ড্যাশবোর্ড অর্থপূর্ণ রেকর্ড দেখায়।
- q: সাধারণ তালিকায় flatten ব্যবহার করলে কী হয়?
  a: এরর পান। ফাংশনটি শুধু তালিকার তালিকা নেয়।
snippets:
- title: selection, না হলে result-এর প্রথম রো
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: এক স্তর ব্র্যাকেট সরান
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: ডেটা manipulation ফাংশন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
দুটি সহায়ক ফাংশন কোয়েরিতে পৌঁছানোর আগে মান ঠিক করে।

**coalesce** প্রথম খালি-নয় মান ফেরত দেয়। দ্বিতীয় মান স্থির টেক্সট হতে হবে না। উদাহরণে তা একই কোয়েরি থেকে, তবে `.selection`-এর বদলে `.result` থেকে। ক্লিকের আগে চার্ট টেবিলের তৃতীয় রো দেখায়। ক্লিকের পর ইউজারের বাছা রো। পেজ খোলার সময় সবচেয়ে বড় অ্যাকাউন্ট দেখাতে একই ধারণা ব্যবহার করতে পারেন।

**flatten** এক স্তর ব্র্যাকেট সরায়। `row` তালিকার তালিকা দেয়, যা ফিল্টার নেয় না। `flatten`-এর পর সাধারণ তালিকা আর ফিল্টার কাজ করে।

একটি ফিল্ডে `column` সরাসরি সেই সাধারণ তালিকা দেয় ও পড়া সহজ। কয়েকটি রো ও কলামের মান সত্যিই এক তালিকায় লাগলে `flatten` রাখুন।

ক্রম গুরুত্বপূর্ণ: ডেটা বাছুন, ঠিক করুন, তারপর `asObject` বা `asString` দিয়ে ফরম্যাট করুন।
