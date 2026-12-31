---
title: ড্যাশবোর্ড পেজ দিয়ে টেবিল দেখান ও লুকান
nav: টেবিল দেখান ও লুকান
description: Show Details ও Hide Details বোতাম দিয়ে দুটি ড্যাশবোর্ড পেজ লিংক করুন, যাতে টেবিল খোলে ও বন্ধ হয় বলে মনে হয়। তারপর প্রিভিউতে পরীক্ষা করুন।
lang: bn
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/bn/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: দ্বিতীয় বোতামের জায়গা করুন
- at: 245
  label: Details থেকে Summary-তে ফেরার লিংক
- at: 258
  label: প্রিভিউতে দুটি বোতামই পরীক্ষা করুন
- at: 300
  label: ছবিকে ক্লিকযোগ্য করুন
questions:
- q: কোড না লিখে ড্যাশবোর্ডে কোনো উইজেট কীভাবে দেখাবেন বা লুকাবেন?
  a: ওই উইজেট ছাড়া হুবহু একই দুটি পেজ বানান এবং লেআউটের পেজে নিয়ে যায় এমন লিংক উইজেট দিয়ে জুড়ুন।
- q: ড্যাশবোর্ডের একটি ছবিতে ক্লিক করলে অন্য পেজ খুলবে, কীভাবে করবেন?
  a: ছবিটি একটি কন্টেইনারের ব্যাকগ্রাউন্ড করুন এবং তার ওপর একটি স্বচ্ছ লিংক উইজেট রাখুন। ইউজার লিংকে ক্লিক করেন, কিন্তু দেখেন ছবি।
snippets:
- title: অন্য পেজ খোলে এমন লিংক উইজেট (ড্যাশবোর্ড JSON)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
links:
- title: 'Salesforce Developers: ড্যাশবোর্ড JSON-এর উদাহরণ'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
দুটি পেজই এখন আছে। বাকি শুধু তাদের মধ্যে যাওয়ার পথ।

1. **Summary**-তে লিংক উইজেট বেছে নিন, গন্তব্য হিসেবে **Page in Layout** বেছে **Details** নিন।
2. **Details** খুলুন। টেবিল রাখুন এবং বোতামের জায়গা করতে উইজেটগুলো নিচে সরান।
3. "Hide Details" লেখা একটি লিংক উইজেট যোগ করে **Summary**-তে পাঠান।
4. ড্যাশবোর্ড প্রিভিউ করে দুটি বোতামই চাপুন।

দুটি বোতাম হুবহু একই জায়গায় রাখুন। তাহলে চোখে মনে হয় একটি বোতামের লেখা বদলাচ্ছে, আর টেবিল খুলছে ও বন্ধ হচ্ছে।

কোনো বোতামে কিছু না হলে আগে তার গন্তব্য দেখুন। নতুন লিংক উইজেটে কোনো পেজ সেট করা থাকে না, আর দ্বিতীয় পেজে এটি সহজেই ভুলে যাওয়া যায়।

ছবি দিয়েও একই আইডিয়া কাজ করে। কন্টেইনারে ব্যাকগ্রাউন্ড ছবি দিন, তার ওপর স্বচ্ছ লিংক বসান, আর ছবিতে ক্লিক করলে ইউজার যেখানে চান সেখানে চলে যাবেন।
