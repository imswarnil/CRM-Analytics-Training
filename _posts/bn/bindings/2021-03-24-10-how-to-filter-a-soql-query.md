---
title: বাইন্ডিং দিয়ে SOQL কোয়েরি ফিল্টার
description: ড্যাশবোর্ডে সিলেক্ট করা মান লাইভ SOQL কোয়েরিতে পাঠান। join ফাংশন WHERE clause-এর দরকারি কোট করা তালিকা বানায়।
lang: bn
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: SOQL কোয়েরি ফিল্টার
icon: plug-zap
permalink: "/bn/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: SOQL step চিনুন
- at: 885
  label: বাইন্ডিংসহ WHERE clause
- at: 912
  label: column ফাংশন যা দেয়
- at: 928
  label: join কোট ও কমা যোগ করে
- at: 966
  label: লাইভ ডেটা ও ডেটাসেট আলাদা হতে পারে
questions:
- q: SOQL কোয়েরির ভেতরে column ও asObject কেন কাজ করে না?
  a: SOQL কোয়েরি টেক্সট, মানগুলো একক কোটে ও মাঝে কমাসহ লাগে। join ফাংশন তালিকা থেকে সেই টেক্সট বানায়।
- q: direct কোয়েরি পাশের ডেটাসেট চার্টের চেয়ে কম স্টেজ দেখায়। এটি কি বাগ?
  a: সবসময় নয়। direct কোয়েরি লাইভ রেকর্ড পড়ে, আর ডেটাসেট শেষ রান যতটা পুরোনো। কোনো স্টেজ তার পর বদলে থাকতে পারে।
snippets:
- title: সিলেকশন অনুসরণ করা SOQL কোয়েরি
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: join যা করে
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: ডেটা manipulation ফাংশন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
direct কোয়েরি সরাসরি Salesforce-এ যায়, তাই টেক্সট সঠিক SOQL হতে হবে। বাইন্ডিংয়ের তালিকা তা নয়। মানে একক কোট ও কমা লাগে।

`join` সেই কাজ করে। তালিকা নিয়ে আইটেমগুলোর মাঝে একটি token বসায়। token হিসেবে `','` দিলে তিনটি স্টেজ মাঝে কোটসহ এক টেক্সট হয়। প্রথম ও শেষ কোট বাইন্ডিংয়ের চারপাশে নিজে টাইপ করেন।

1. `column` সিলেক্ট করা স্টেজ নাম জড়ো করে।
2. `join` মাঝে token বসায়।
3. `asString` ফলটি কোয়েরিতে লেখে।

কিছু সিলেক্ট না থাকলে কোয়েরির কোনো কাজের মান থাকে না। সোর্সকে required selection করুন, বা default যোগ করুন।

উদাহরণে তিনটি স্টেজ সিলেক্ট আর মাত্র দুটি ফেরে। ডেটাসেট লাইভ রেকর্ডের চেয়ে পুরোনো ছিল। ইউজারদের বলুন কোন চার্ট লাইভ, না হলে তাঁরা ভুল রিপোর্ট করবেন।

নতুন ফাংশন `asSQLWhere`-ও আছে, যা SOQL-এর পূর্ণ শর্ত লিখতে পারে।
