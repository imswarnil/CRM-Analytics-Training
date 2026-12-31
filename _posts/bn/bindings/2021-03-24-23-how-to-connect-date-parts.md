---
title: দুই ডেটাসেটের date part কানেক্ট করুন
description: তারিখ ফিল্টার দুই ডেটাসেটে কাজ করে, মাসের বারে ক্লিক করে না। চার্ট আসলে যে বছর ও মাস ফিল্ড পাঠায় তা কানেক্ট করুন।
lang: bn
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: date part কানেক্ট
icon: calendar-range
permalink: "/bn/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: ডেটায় date part প্রস্তুত
- at: 784
  label: কানেক্টেড তারিখ ও তারিখ ফিল্টার
- at: 828
  label: মাসে ক্লিকে কিছু হয় না
- at: 856
  label: date group-এর আসল নাম
- at: 894
  label: JSON-এ কানেকশন এডিট
- at: 984
  label: ক্লিক পরীক্ষা করুন
questions:
- q: দুটি ডেটাসেট Close Date-এ কানেক্টেড, তবু মাসের বার ক্লিক অন্য চার্ট ফিল্টার করে না। কেন?
  a: চার্ট তারিখ নয়, মিলিত বছর ও মাস ফিল্ড পাঠায়। সেই মিলিত ফিল্ডের নিজস্ব কানেকশন লাগে।
- q: '"This week" বা "Late"-এর মতো তারিখ বাকেট কোথায় হিসাব করবেন?'
  a: রেসিপি বা ডেটাফ্লোতে। সাধারণ ফিল্ড হয় যা দিয়ে সবাই ফিল্টার করতে পারেন, আর বাইন্ডিং লাগে না।
snippets:
- title: বছর ও মাসে কানেকশন
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
দুটি ডেটাসেট ক্লোজ ডেটে কানেক্টেড। ওপরের তারিখ ফিল্টার প্রত্যাশামতো দুটি চার্ট বদলায়। কিন্তু এক মাসের বারে ক্লিক শুধু নিজের ডেটাসেট বদলায়।

কারণ চার্ট যা পাঠায়। বছর ও মাস ধরে গ্রুপ করা চার্ট তারিখ পাঠায় না। মাঝে তিনটি tilde-সহ মিলিত ফিল্ড পাঠায়, `CloseDate_Year~~~CloseDate_Month`। আপনার কানেকশনে তা নেই।

1. চার্টের কোয়েরি দেখে date group-এর নাম কপি করুন।
2. JSON খুলে `dataSourceLinks` খুঁজুন।
3. তারিখের কানেকশন কপি করে নতুন হিসেবে পেস্ট করুন।
4. কপিতে প্রতি ডেটাসেটের বছর ও মাসের নাম দিন।

মূলটিও রাখুন। তারিখ ফিল্টারের তবু লাগে। সময় বাঁচাতে ভিডিও সেটিই সরাসরি বদলায়।

চার্ট কোয়ার্টারে গ্রুপ করলে কোয়ার্টার নামের কানেকশন করুন। নিজের date group-এ রেসিপিতে ফিল্ড যোগ করে সেটি কানেক্ট করুন।
