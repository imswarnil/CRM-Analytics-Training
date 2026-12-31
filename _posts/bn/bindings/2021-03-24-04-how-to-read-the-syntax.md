---
title: বাইন্ডিং সিনট্যাক্স কীভাবে পড়বেন
description: 'CRM Analytics বাইন্ডিং ভেতর থেকে বাইরে পড়ুন: সোর্স কোয়েরি, selection বা result, রো, কলাম, default মান ও আউটপুট ফরম্যাট।'
lang: bn
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: বাইন্ডিং পড়ুন
icon: scan-eye
permalink: "/bn/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: মান ও তার ফরম্যাট খুঁজুন
- at: 1039
  label: দুটি কার্লি ব্র্যাকেট বাইন্ডিং চিহ্নিত করে
- at: 1059
  label: cell, column বা row
- at: 1128
  label: selection বা result
- at: 1194
  label: খালি সিলেকশনের default
- at: 1218
  label: বা সিলেকশন বাধ্যতামূলক করুন
questions:
- q: selection বাইন্ডিং ও result বাইন্ডিংয়ের পার্থক্য কী?
  a: selection বাইন্ডিং ইউজার কোয়েরিতে যা ক্লিক করেছেন তা ব্যবহার করে। result বাইন্ডিং কোয়েরির ফেরত দেওয়া রো ব্যবহার করে, তাই ক্লিক লাগে না।
- q: cell(Stage_1.selection, 0, "StageName")-এ 0 মানে কী?
  a: রো ইনডেক্স, আর গোনা শূন্য থেকে। প্রথম সিলেক্ট করা রো নেয়।
- q: কিছু সিলেক্ট না থাকলে বাইন্ডিং ফেল করা কীভাবে থামাবেন?
  a: coalesce দিয়ে default দিন, বা সোর্স কোয়েরি single selection (required) করুন যাতে সবসময় মান থাকে।
snippets:
- title: default-সহ একটি মান
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: একই জায়গা, selection বা result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Interaction সিনট্যাক্স
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
বাইন্ডিং দুই জোড়া কার্লি ব্র্যাকেটের মাঝে থাকে। ভেতর থেকে বাইরে না পড়া পর্যন্ত কঠিন দেখায়।

1. **কোন কোয়েরি?** প্রথম নাম সোর্স কোয়েরির ID, লেবেল নয়।
2. **Selection না result?** `.selection`-এ ক্লিকের অপেক্ষা। `.result`-এ কোয়েরি যা ফেরত দেয় তা নেয়, সেই কোয়েরি কোনো উইজেটে না থাকলেও।
3. **কতটা?** `cell` একটি মান দেয়, `column` একটি ফিল্ডের মানগুলো, `row` পুরো রো।
4. **কোনটি?** সংখ্যাটি রো, শূন্য থেকে গোনা। তারপর ফিল্ডের নাম।
5. **খালি হলে?** `coalesce` বদলে ব্যবহারের মান দেয়।
6. **কোন রূপে?** শেষ অংশ, যেমন `asString()`, যেখানে বসবে সেই অনুযায়ী আউটপুট গড়ে।

বেশিরভাগ ভুল ১ ও ৬ নম্বরে: ID-র জায়গায় লেবেল, বা ভুল রূপ।

বাড়তি কোড ছাড়া খালি মান এড়াতে সোর্স কোয়েরি required single selection করুন।
