---
title: প্রতিটি অ্যাকাউন্টে কেসের সংখ্যা যোগ করুন
nav: প্রতি অ্যাকাউন্টে কেস
description: Look Up Multiple Values দিয়ে কেস অ্যাকাউন্টে জয়েন করুন, ডেটাসেট রেজিস্টার করে ফল যাচাই করুন। অ্যাকাউন্ট বাঁয়ে, কেস ডানে।
lang: bn
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/bn/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: অ্যাকাউন্ট বাঁয়ে, কেস ডানে
- at: 505
  label: দুটি কি সেট করুন
- at: 560
  label: Look Up Multiple Values বেছে নিন
- at: 573
  label: রেজিস্টার করে চালান
- at: 633
  label: জড়ো করা টেক্সটে গ্রুপ করবেন না
- at: 675
  label: সংখ্যা যাচাই করুন
questions:
- q: অ্যাকাউন্ট থেকে কেসে single-value lookup ব্যবহার করলে কেস কাউন্ট কী দেখাবে?
  a: প্রতি অ্যাকাউন্টে সর্বোচ্চ ১, কারণ শুধু একটি মিলে যাওয়া কেস নেওয়া হয়। multi-value অপারেশনই সবগুলো যোগ করে।
- q: কোনো অ্যাকাউন্টের কেস নেই। লুকআপের পর কী পাবেন, আর কী করবেন?
  a: ফিল্ডটি ০ নয়, খালি থাকে। দেখাতে বা হিসাব করতে চাইলে পরের ধাপে খালি মানকে ০ করুন।
snippets:
- title: ডেটাফ্লো নোড হিসেবে multi-value lookup
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
এবার কেসগুলো তাদের অ্যাকাউন্টে উঠবে।

1. একটি **augment** নোড যোগ করুন।
2. **Left** হলো অ্যাকাউন্টস নোড, কি `Id`।
3. **Right** হলো যে নোডে কাউন্ট ফ্ল্যাগ যোগ হয়েছে, কি `AccountId`।
4. রিলেশনশিপের নাম দিন `Cases`।
5. ডান দিক থেকে শুধু কাউন্ট ফিল্ডটি নিন।
6. অপারেশন **Look Up Multiple Values** করুন।
7. একটি **register** নোড যোগ করুন, ডেটাসেটের নাম দিন, তারপর ডেটাফ্লো আপডেট করে চালান।

যাচাই করতে নতুন ডেটাসেট এক্সপ্লোর করুন, অ্যাকাউন্ট নাম দিয়ে গ্রুপ করে কেস কাউন্টের যোগফল দেখান। দুই-তিনটি অ্যাকাউন্ট Salesforce-এর সঙ্গে মিলিয়ে দেখুন।

৬ নম্বর ধাপেই কাজটি হয়। ডিফল্ট অপারেশন Look Up Single Value থাকলে জব কোনো এরর ছাড়াই শেষ হয় আর প্রতিটি অ্যাকাউন্ট সর্বোচ্চ একটি কেস দেখায়।

রেসিপিতে Lookup টাইপের Join নোড ও তার multiple values অপশন দিয়ে এটি করেন। বাঁ-ডানের নিয়ম একই: যে অবজেক্টের একটি করে রো চান, সেটি আগে।
