---
title: বাইন্ডিংয়ে cell, column ও row
description: তিনটি সিলেক্ট করা রোর টেবিল দিয়ে দেখুন CRM Analytics বাইন্ডিংয়ে cell, column ও row কী ফেরত দেয়, আর প্রতিটি কোন রো ও ফিল্ড নেয়।
lang: bn
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column ও row
icon: table-properties
permalink: "/bn/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: তিনটি সিলেক্ট করা রোর টেবিল
- at: 1538
  label: cell যা ফেরত দেয়
- at: 1570
  label: column যা ফেরত দেয়
- at: 1597
  label: row যা ফেরত দেয়
- at: 1648
  label: asObject-সহ cell
questions:
- q: row(Table_1.selection, [], []) কী ফেরত দেয়?
  a: সব সিলেক্ট করা রো সব কলামসহ, তালিকার তালিকা হিসেবে। খালি ইনডেক্স তালিকা মানে প্রতিটি রো।
- q: cell(Table_1.selection, 0, "AccountId")-এ 0 মানে কী?
  a: প্রথম সিলেক্ট করা রো। গোনা শুরু শূন্য থেকে, তাই 2 হলো তৃতীয় সিলেক্ট করা রো।
snippets:
- title: Table_1-এ তিনটি রো সিলেক্ট
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: ডেটা selection ফাংশন
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
একটি কোয়েরি থেকে কী নেবেন তা ঠিক করে selection ফাংশন। ভাবুন একটি টেবিলে তিনটি রো সিলেক্ট করা আছে।

- `cell` একটি মান ফেরত দেয়। আপনি একটি রো নম্বর ও একটি ফিল্ড দেন। রো নম্বর শুরু হয় 0 থেকে।
- `column` সব সিলেক্ট করা রো থেকে একটি ফিল্ডের মানগুলো তালিকা হিসেবে ফেরত দেয়।
- `row` পুরো রো ফেরত দেয়। রো নম্বর ও ফিল্ড বলে দিতে পারেন। খালি তালিকা মানে সবগুলো।

`row` তালিকার ভেতরে তালিকা ফেরত দেয়, একটি ফিল্ড নিলেও। JSON-এর কিছু জায়গা এই আকার নেয় না, আর উইজেট এরর দেখায়।

শেষে আপনি রূপের জন্য একটি ফাংশন যোগ করেন, যেমন cell-এর জন্য `asString()` বা তালিকার জন্য `asObject()`। পুরোনো উত্তরে `cell`-এর সঙ্গে `asObject()` দেখতে পারেন। এখানে তা `cell`-এর সঙ্গে `asString()`-এর মতোই ফল দেয়।

শেখার ভালো উপায় টেবিলে কয়েকটি রো সিলেক্ট করে তিন ফাংশনের আউটপুট তুলনা করা।
