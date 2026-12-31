---
title: রেসিপিতে নিজের ক্রমে স্টেজ সাজান
nav: নিজস্ব সর্ট ক্রম
description: চার্ট স্টেজের নাম A থেকে Z সাজায়। case ফর্মুলায় প্রতি স্টেজের সামনে সংখ্যা দিন, funnel আপনার সেলস প্রসেস অনুসরণ করবে।
lang: bn
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/bn/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: স্টেজে A থেকে Z কেন ভুল
- at: 1465
  label: একটি কাস্টম ফর্মুলা খুলুন
- at: 1479
  label: প্রতি স্টেজে এক লাইন লিখুন
- at: 1529
  label: Else বাকি স্টেজ ধরে
- at: 1569
  label: নতুন কলাম যাচাই করুন
questions:
- q: চার্টে প্রসেস ক্রমে সেলস স্টেজ কীভাবে দেখাবেন?
  a: রেসিপিতে প্রতিটি স্টেজ নামের আগে সংখ্যা দেওয়া ফিল্ড বানান, তারপর সেটি ধরে গ্রুপ ও সর্ট করুন।
- q: স্টেজ নামের আগে 1 নয়, 01 লিখবেন কেন?
  a: ফিল্ডটি টেক্সট, তাই অক্ষর ধরে ধরে সর্ট হয়। দশ বা বেশি মানে "10", "2"-এর আগে আসত। দুই অঙ্ক তা এড়ায়।
snippets:
- title: সামনে সংখ্যাসহ স্টেজ
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
funnel প্রথম থেকে শেষ স্টেজ পর্যন্ত চলা উচিত। চার্ট আপনার সেলস প্রসেস জানে না, তাই অক্ষর বা আকার ধরে সাজায়।

সমাধান নামের সামনে অবস্থান দেওয়া নতুন টেক্সট ফিল্ড: "01 - Prospecting", "02 - Qualification" ইত্যাদি। সেই ফিল্ড A থেকে Z সাজালে সব জায়গায় সঠিক ক্রম।

1. স্টেজ কলাম সিলেক্ট করে **Custom Formula** খুলুন।
2. প্রতি স্টেজে এক `when` দিয়ে `case` লিখুন। ফিল্ডের লেবেল নয়, API নাম `StageName` ব্যবহার করুন।
3. তালিকায় না থাকা সবের জন্য `else` যোগ করুন।
4. আউটপুট টাইপ text দিন, ফিল্ডের নাম দিয়ে Apply-তে ক্লিক করুন।

Salesforce Setup থেকে স্টেজের নাম কপি করুন। একটি অক্ষর আলাদা হলে রো `else`-এ যায়।

দুর্বল দিক রক্ষণাবেক্ষণ। পরের বছর কেউ স্টেজ যোগ করলে রেসিপি এডিট না করা পর্যন্ত তা "Other"-এ পড়ে। সেখানে "99 - Not mapped"-এর মতো স্পষ্ট লেবেল দিন, যাতে ফাঁকটি সহজে দেখা যায়।
