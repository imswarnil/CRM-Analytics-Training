---
title: 'রোল হায়ারার্কি flatten: কীভাবে কাজ করে'
description: flatten নোড একটি রোলের ওপরের প্রতিটি ম্যানেজারকে এক ফিল্ডে লেখে। প্যারেন্ট-চাইল্ড টেবিল কীভাবে পথ হয় ও row-level security-তে কেন লাগে।
lang: bn
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: হায়ারার্কি flatten
icon: network
permalink: "/bn/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: কখন flatten লাগে
- at: 976
  label: কাগজে ছোট হায়ারার্কি
- at: 1017
  label: টেবিল হিসেবে একই হায়ারার্কি
- at: 1046
  label: flatten কী যোগ করে
- at: 1121
  label: পথটি ডেটাসেটের সঙ্গে জয়েন করুন
- at: 1169
  label: ম্যানেজার টিমের রো কীভাবে দেখেন
questions:
- q: flatten ট্রান্সফরমেশন কী করে?
  a: 'নোড ও প্যারেন্টের টেবিল পড়ে প্রতিটি নোডকে দুটি নতুন ফিল্ড দেয়: ওপরের সবার multi-value তালিকা, আর টেক্সট হিসেবে একই পথ।'
- q: ম্যানেজারদের নিচের সবার রেকর্ড কীভাবে দেখতে দেবেন?
  a: রোল হায়ারার্কি flatten করুন, প্রতি রেকর্ডের ওনারের সঙ্গে রোল জয়েন করুন, আর ইউজারের রোল তালিকায় আছে কি না যাচাই করা security predicate লিখুন।
- q: রোল ছাড়া কোন হায়ারার্কি flatten করা যায়?
  a: প্যারেন্ট ফিল্ডওয়ালা যেকোনো, যেমন parent অ্যাকাউন্ট, প্রোডাক্ট ফ্যামিলি বা টেরিটরি।
snippets:
- title: ইউজার রোল flatten করুন
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Salesforce-এ প্রতিটি রোল শুধু তার সরাসরি প্যারেন্টকে চেনে। টেবিল বলে Z রিপোর্ট করেন V-কে, আর V করেন M-কে, কিন্তু কোনো রো বলে না Z, M-এর নিচেও।

flatten সেই মই বেয়ে পুরো পথ এক রোতে লেখে। Z-এর ফল "V, M"। শীর্ষ রোলের ওপরে কেউ নেই।

ডেটার সঙ্গে জয়েন করলে কাজে লাগে:

1. ইউজার রোল পড়ে flatten করুন।
2. ফলটি রোল ধরে ইউজারের সঙ্গে জয়েন করুন।
3. ওনার ধরে ইউজারকে অপরচুনিটির সঙ্গে জয়েন করুন।

এখন প্রতিটি অপরচুনিটি তার ওনারের ওপরের রোলের তালিকা বহন করে। M-এর নিজের কোনো ডিল না থাকতে পারে, কিন্তু টিমের প্রতিটি রোতে M-এর রোল আছে, তাই security নিয়ম M-কে দেখতে দিতে পারে।

একটি সেটিং বিভ্রান্তি ঘটায়। ডিফল্টে তালিকায় শুধু ওপরের রোল, রোলটি নিজে নয়। দুটোই লাগলে **Include self ID** চালু করুন, বা security নিয়মে রেকর্ড ওনার যোগ করুন।
