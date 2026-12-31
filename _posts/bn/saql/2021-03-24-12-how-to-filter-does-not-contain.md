---
title: 'SAQL ফিল্টার: does not contain'
description: ভিডিওতে ফিল্টার মেনুতে contains আছে, উল্টোটি নেই। contains সেট করে SAQL খুলুন এবং শর্তের আগে বিস্ময় চিহ্ন দিয়ে উল্টে দিন।
lang: bn
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: Does not contain
icon: ban
permalink: "/bn/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: যে ফিল্টারটি নেই
- at: 575
  label: contains দিয়ে শুরু করুন
- at: 601
  label: SAQL-এ উল্টে দিন
- at: 627
  label: মেজারের জন্য null ফিল্টার
questions:
- q: SAQL-এ "Closed" আছে এমন সব স্টেজ কীভাবে বাদ দেবেন?
  a: 'ব্র্যাকেটের শর্তের আগে বিস্ময় চিহ্ন দিন: !(''StageName'' matches "Closed")।'
- q: matches অপারেটর কি বড়-ছোট হাতের অক্ষরে সংবেদনশীল?
  a: না। বড়-ছোট যা-ই হোক, মানের যেকোনো জায়গায় টেক্সটটি খুঁজে পায়। এটি wildcard বা একটি অক্ষরের সার্চ সমর্থন করে না।
snippets:
- title: মিলগুলো ছাড়া সবকিছু
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'SAQL গাইড: comparison operators'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
নামে "en" আছে এমনগুলো ছাড়া সব ইন্ডাস্ট্রি চান। ভিডিওর ফিল্টার মেনুতে আছে equals, does not equal ও contains। "does not contain" নেই।

বেশিরভাগ কাজ মেনুকে করতে দিন:

1. ইন্ডাস্ট্রিতে **contains** ও আপনার টেক্সট দিয়ে ফিল্টার যোগ করুন।
2. আগে ফল দেখুন। যা সরাতে চান শুধু তা-ই দেখা উচিত, এখানে Energy ও Engineering।
3. SAQL মোডে যান। ফিল্টারে `matches` শব্দটি আছে।
4. শর্তটি ব্র্যাকেটে রেখে আগে বিস্ময় চিহ্ন দিন।
5. কোয়েরি চালিয়ে চার্টে ফিরুন।

২ নম্বর ধাপে সময় দেওয়া সার্থক। ছোট টেক্সট প্রত্যাশার চেয়ে বেশি মেলে। "en" আছে "Entertainment" ও "Government"-এও। না দেখে ফিল্টার উল্টে দিলে এমন রো সরান যার অভাব পরে ছাড়া কেউ টের পাবেন না।

সংখ্যার জন্য SAQL লাগে না। ফিল্টার মেনুতে আগে থেকেই "is null" ও "is not null" আছে।
