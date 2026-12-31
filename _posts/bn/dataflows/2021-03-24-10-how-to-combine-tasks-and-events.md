---
title: append দিয়ে অ্যাক্টিভিটি ডেটাসেট বানান
description: Salesforce অ্যাক্টিভিটি রাখে দুটি অবজেক্টে, Task ও Event। দুটোই পড়ে একই ফিল্ড দিন, তারপর একটি ডেটাসেটে append করুন।
lang: bn
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: Task ও Event append
icon: list-plus
permalink: "/bn/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: অ্যাক্টিভিটিতে দুই অবজেক্ট কেন লাগে
- at: 457
  label: সেলস অ্যাপকে উদাহরণ নিন
- at: 484
  label: event নোডগুলো খুঁজুন
- at: 512
  label: Task, তারপর append
- at: 546
  label: যে পাঁচটি নোড লাগে
questions:
- q: সব Salesforce অ্যাক্টিভিটির একটি ডেটাসেট কীভাবে বানাবেন?
  a: দুটি digest নোডে Task ও Event পড়ুন, প্রতিটিতে মিলে যাওয়া ফিল্ড যোগ করুন, append করে ফল register করুন। একটি টাইপ ফিল্ড যোগ করুন যাতে আলাদা করা যায়।
- q: দুটি সোর্সের কলাম আলাদা। append-এর আগে কী করবেন?
  a: দুটোকে একই ফিল্ড নাম ও টাইপ দিন, আর অনুপস্থিতগুলো স্থির মানে ভরুন। ডেটাফ্লোতে disjoint schema-ও অনুমতি দেওয়া যায়, তাতে অনুপস্থিত মান খালি থাকে।
snippets:
- title: দুটি সোর্স append করুন
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"আমাকে সব অ্যাক্টিভিটি দেখাও" খুব সাধারণ অনুরোধ, আর পড়ার মতো একটিমাত্র Activity অবজেক্ট নেই। কল ও to-do থাকে Task-এ। মিটিং Event-এ। এদের একত্র করতে হয়।

পাঁচটি নোড লাগে:

1. Event পড়ুন।
2. Task পড়ুন।
3. Event-এ ফিল্ড যোগ করুন।
4. Task-এ ফিল্ড যোগ করুন।
5. দুটোকে append করুন।

৩ ও ৪ নম্বরই আসল কাজ। দুই দিকে একই নামের একই কলাম থাকা উচিত। "Task" বা "Event" বলা একটি ফিল্ড যোগ করুন, না হলে পরে আলাদা করা যাবে না। append-এর পর ওনার লুকআপ করতে পারেন, বা ফলটি অ্যাকাউন্ট ও অপরচুনিটির সঙ্গে জয়েন করতে পারেন।

এটি নতুন করে উদ্ভাবন করতে হবে না। টেমপ্লেট থেকে Sales Analytics অ্যাপ তৈরি করুন, তার ডেটাফ্লো খুলে "event" সার্চ করুন। নোডগুলো সব ফিল্ডসহ সেখানে আছে, আর JSON ভিউ থেকে কপি করা যায়। অ্যাপটি কেউ ব্যবহার না করলেও করা সার্থক।
