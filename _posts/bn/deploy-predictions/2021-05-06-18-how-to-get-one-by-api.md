---
title: 'API দিয়ে প্রেডিকশন: স্কোর, কারণ, উন্নতি'
nav: API দিয়ে প্রেডিক্ট
description: অন্য সিস্টেম Salesforce-এ ফিল্ড মান পাঠিয়ে প্রেডিকশন ফেরত পায়। রিকোয়েস্ট এবং কারণ ও উন্নতি পেতে লাগা সেটিংস দেখুন।
lang: bn
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/bn/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: প্রেডিকশন ব্যবহারের তৃতীয় উপায়
- at: 1010
  label: ফিল্ড পাঠান, উত্তর পান
- at: 1023
  label: ডেটাফ্লো যা ফেরত দেয় না
- at: 1039
  label: ডকুমেন্টেশন কোথায়
- at: 1068
  label: তিন উপায় একসঙ্গে
questions:
- q: API কল স্কোর দেয় কিন্তু কারণ নয়। কেন?
  a: 'API ভার্সন ৫০.০ থেকে ডিফল্টে শুধু প্রেডিকশন আসে। সেটিংসে বেশি চান: শীর্ষ কারণে maxMiddleValues আর উন্নতিতে maxPrescriptions।'
- q: এক API রিকোয়েস্টে কতগুলো Salesforce রেকর্ড স্কোর করা যায়?
  a: সর্বোচ্চ ২০০ রেকর্ড ID। বেশি হলে কয়েকটি রিকোয়েস্টে ভাগ করুন বা বাল্ক স্কোরিং জব নিন।
snippets:
- title: POST /smartdatadiscovery/predict-এ রিকোয়েস্ট
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: REST রিকোয়েস্টে প্রেডিকশন নিন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
ওয়েব শপ বা পরিকল্পনা টুল একই প্রেডিকশন ব্যবহার করতে পারে। সে তিনটি জিনিসসহ Salesforce-এ রিকোয়েস্ট পাঠায়: প্রেডিকশনের ID, কলামের নাম, আর এক বা একাধিক রো মান। উত্তরে প্রতি রোর একটি প্রেডিকশন, একই ক্রমে।

প্রেডিকশন সেই অবজেক্টের হলে Salesforce রেকর্ডের ID-ও পাঠানো যায়। তখন Salesforce নিজে মান পড়ে।

API স্কোর, প্রধান কারণ ও সাজেস্ট করা উন্নতি ফেরত দিতে পারে। শেষ দুটি সেটিংসে চাইতে হয়। এই ভিডিওর ডেটাফ্লো শুধু স্কোর দেয়।

Einstein Discovery-সহ লাইসেন্স লাগে, আর কল বানাতে একজন ডেভেলপার।

এখন তিনটি উপায়ই জানেন:

- **রেকর্ড পেজ**, একটি রেকর্ডের সিদ্ধান্তে
- **ডেটাসেট**, তালিকা, ড্যাশবোর্ড ও চুপচাপ পরীক্ষায়
- **API**, Salesforce-এর বাইরের সবকিছুতে

সবগুলো একই মডেল ব্যবহার করতে পারে, তাই একবার ট্রেইন করে ইউজারের মানানসই জায়গা বাছুন।
