---
title: বাইন্ডিংয়ে cell, column ও row
description: CRM Analytics বাইন্ডিংয়ে cell, column ও row কী ফেরত দেয়, কখন asString বা asObject, আর তালিকার ভেতরে তালিকা কেন ফিল্টার ভাঙে।
lang: bn
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column ও row
icon: table-properties
permalink: "/bn/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString ও asObject
- at: 1375
  label: row হলো তালিকার তালিকা
- at: 1406
  label: যা বদলান তার আকার মেলান
- at: 1489
  label: তিনটি সিলেক্ট করা রোর টেবিল
- at: 1528
  label: cell যা ফেরত দেয়
- at: 1567
  label: column ও row যা ফেরত দেয়
questions:
- q: কখন asObject আর কখন asString?
  a: কোয়েরি তালিকা বা অবজেক্ট আশা করলে, যেমন ফিল্টার মান বা compact form-এর মেজার, asObject। টেক্সট আশা করলে, যেমন রং বা লেবেল, asString।
- q: row(Table_1.selection, [], []) কী ফেরত দেয়?
  a: সব সিলেক্ট করা রো সব কলামসহ, তালিকার তালিকা হিসেবে। খালি ইনডেক্স তালিকা মানে প্রতিটি রো।
- q: বাইন্ডিংয়ের শেষে serialization ফাংশন লাগে?
  a: হ্যাঁ। selection ফাংশন ডেটা বাছে, আর শেষ ফাংশন কোয়েরি বা উইজেট প্রপার্টির প্রত্যাশিত রূপ দেয়।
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
দুটি পছন্দ ঠিক করে বাইন্ডিং কাজ করে কি না: কী নিচ্ছেন, আর তার রূপ কী।

**কী নিচ্ছেন**

- `cell` একটি মান ফেরত দেয়।
- `column` একটি ফিল্ডের মানগুলো তালিকা হিসেবে।
- কয়েকটি রোসহ `row` তালিকার ভেতরে তালিকা ফেরত দেয়।

**কোন রূপ**

- `asString()` ডেটাকে টেক্সট করে। ফাইলে যেখানে টেক্সট, যেমন রং, সেখানে ব্যবহার করুন।
- `asObject()` ডেটা না বদলে পাঠায়। ফাইলে যেখানে তালিকা, যেমন groups বা ফিল্টার মান।

SAQL কোয়েরির নিজস্ব সেট আছে, যেমন `asEquality`, `asGrouping`, `asRange` ও `asProjection`।

JSON-এর অংশ প্রতিস্থাপনের আগে এখন কী আছে দেখুন আর স্কোয়ার ব্র্যাকেট গুনুন। ফিল্টার মানে এক জোড়া। আপনার বাইন্ডিং দুই জোড়া দিলে উইজেট এরর দেখায়।

শেখার ভালো উপায় টেবিলে কয়েকটি রো সিলেক্ট করে তিন ফাংশনের আউটপুট তুলনা করা।
