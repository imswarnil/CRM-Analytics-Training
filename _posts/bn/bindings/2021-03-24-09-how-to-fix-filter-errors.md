---
title: 'বাইন্ডিং ফিল্টার এরর: column, row, asObject'
description: compact ফিল্টার একটি সাধারণ তালিকা চায়। column ও asObject কেন কাজ করে, row কেন এরর দেয়, asString কেন চুপচাপ ফল দেয় না।
lang: bn
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: Column ও row এরর
icon: triangle-alert
permalink: "/bn/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column ও asObject কাজ করে
- at: 634
  label: ফিল্টার কী আশা করে
- at: 663
  label: row ও asObject এরর দেয়
- at: 707
  label: column ও asString কিছু পায় না
- at: 796
  label: row ও asString কিছু পায় না
questions:
- q: compact কোয়েরিতে কয়েকটি সিলেক্ট করা মানের ফিল্টারে কোন বাইন্ডিং?
  a: column ও asObject। সাধারণ তালিকা ফেরত দেয়, যা in operator আশা করে।
- q: বাইন্ডিং এরর দেয় না, কিন্তু চার্ট সবসময় খালি। কী ভুল হতে পারে?
  a: সম্ভবত asString তালিকাকে টেক্সট করেছে। ফিল্টার তখন ব্র্যাকেট ও কোটসহ সেই টেক্সট খোঁজে আর কিছু পায় না।
- q: দুই ধরনের বাইন্ডিং এরর কী?
  a: validation এরর ভুল সিনট্যাক্স থেকে, যেমন escape না করা কোট। execution এরর চলার সময় আসে, কলাম না থাকলে বা ডেটার আকার ভুল হলে।
snippets:
- title: compact ফিল্টারে ভালো ও খারাপ
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Interaction এরর
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
compact কোয়েরির ফিল্টার মানের একটি তালিকা নেয়। অনুশীলন ড্যাশবোর্ড তাতে চারটি সমন্বয় চেষ্টা করে।

- **column + asObject** কাজ করে। তিনটি সিলেক্ট করা রো তিন ID-র তালিকা দেয়।
- **row + asObject** ক্লিক করামাত্র এরর দেয়। ফল তালিকার ভেতরে তালিকা, এক ব্র্যাকেট বেশি।
- **column + asString** কোনো এরর ও কোনো রো দেয় না। ব্র্যাকেট ও কোটসহ তালিকাটি এক টুকরো টেক্সট হয়, আর কোনো রেকর্ডের সেই ID নেই।
- **row + asString** একইভাবে শেষ হয়।

নীরব ক্ষেত্রগুলোতে সবচেয়ে সময় যায়, কারণ ড্যাশবোর্ড সুস্থ দেখায়। চার্ট খালি হলে Show Details খুলে চূড়ান্ত কোয়েরিতে মান দেখুন। কোটের আগে ব্যাকস্ল্যাশ দেখলে তালিকা টেক্সটে বদলে গেছে।

compact ফিল্টারের নিয়ম ছোট: মানের জন্য `column`, রূপের জন্য `asObject`।
