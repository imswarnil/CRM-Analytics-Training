---
title: computeRelative-এ রো partition ও সর্ট
description: রো গ্রুপ ও সর্ট না থাকলে computeRelative ভুল উত্তর দেয়। edgemart দিয়ে CSV ডেটাসেট লোড, অপরচুনিটি ধরে partition ও তারিখে সাজান।
lang: bn
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: Partition ও সর্ট ক্রম
icon: list-ordered
permalink: "/bn/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: রোর ক্রম কেন গুরুত্বপূর্ণ
- at: 1332
  label: আলাদা ডেটাফ্লো বানান
- at: 1343
  label: edgemart দিয়ে CSV ডেটাসেট লোড
- at: 1402
  label: partition ও ক্রম বাছুন
- at: 1443
  label: স্প্রেডশিটে ফল দেখুন
questions:
- q: computeRelative-এ partition by ও order by কী করে?
  a: partition by একটি জিনিসের রো একত্র করে, যেমন একটি অপরচুনিটি। order by সেই গ্রুপের ভেতর রো সর্ট করে, যাতে previous ও next-এর স্পষ্ট মানে থাকে।
- q: একটি partition-এর প্রথম রোতে previous() কী ফেরত দেয়?
  a: আগের রো নেই, তাই null বা আপনার দেওয়া default মান। অন্য partition থেকে কখনো রো নেয় না।
snippets:
- title: অপরচুনিটি ধরে গ্রুপ, সবচেয়ে পুরোনো রো আগে
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
রো ক্রমে না থাকলে "previous"-এর কোনো মানে নেই। আপলোড করা ফাইল মাস অনুযায়ী সর্ট, তাই একটি অপরচুনিটির ওপরের রো অন্য অপরচুনিটির। কোনো ফিল্ড যোগের আগে তা ঠিক করুন।

1. এই অনুশীলনের জন্য নতুন ডেটাফ্লো বানান।
2. একটি edgemart নোড যোগ করে CSV ডেটাসেট বাছুন। এটি এই ডেটাফ্লোতে বানানো নয়, তাই লোড করতে হবে।
3. সেই নোডকে সোর্স করে computeRelative নোড যোগ করুন।
4. **Partition by** অপরচুনিটি দিন।
5. **Order by** স্ন্যাপশট ডেট দিন, ascending।

স্প্রেডশিট সর্ট করার মতো ভাবুন। প্রথম অপরচুনিটির সব রো একসঙ্গে আসে, পুরোনোটি ওপরে, তারপর দ্বিতীয়টির সব রো।

প্রতি গ্রুপের প্রথম রোর আগে কিছু নেই। ফিল্ডে "N/A"-এর মতো default দিন, যাতে খালি না থাকে।

আমাদের ফাইল অপরচুনিটির নাম ব্যবহার করে। আসল ডেটায় রেকর্ড ID ব্যবহার করুন, কারণ দুটি ডিলের একই নাম হতে পারে আর তখন এক গ্রুপে মিশে যেত।
