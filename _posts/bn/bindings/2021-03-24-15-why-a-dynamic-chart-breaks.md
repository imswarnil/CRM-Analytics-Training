---
title: 'columnMap: ডায়নামিক চার্ট কেন ভাঙে'
description: চার্ট তার ফিল্ড columnMap-এ মনে রাখে। গ্রুপিং বাইন্ডের আগে উইজেট ও কোয়েরিতে পরিষ্কার করুন, না হলে পুরোনো ফিল্ড খোঁজে।
lang: bn
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: column map পরিষ্কার
icon: table-2
permalink: "/bn/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: কোন কোয়েরিতে বদল লাগে
- at: 422
  label: কোয়েরিতে column map
- at: 460
  label: কোয়েরি ব্যবহার করা উইজেট খুঁজুন
- at: 496
  label: উইজেটে column map
- at: 508
  label: দুই জায়গায় কেন
questions:
- q: ড্যাশবোর্ড JSON-এ columnMap কী?
  a: চার্টকে বলে কোন ফিল্ড কোন অংশে যায়, যেমন বার, অ্যাক্সিস বা trellis। চার্ট বানানোর সময় ডিজাইনার লেখে।
- q: columnMap-এ বাইন্ডিং দেওয়া যায়?
  a: না, সেখানে বাইন্ডিং সমর্থিত নয়। map সরান, যাতে চার্ট নতুন কোয়েরি ফল থেকে কলাম বের করে।
snippets:
- title: 'ভিডিওতে: map নেই'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'Salesforce গাইডে: খালি columns তালিকা'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Group interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
চার্ট তার ফিল্ডের ছোট একটি map রাখে: এটি অ্যাক্সিসে, ওটি বার। নাম `columnMap`। বাইন্ডিং গ্রুপিং বদলালে map তবু পুরোনো ফিল্ডের নাম বলে, আর চার্ট কাজ করে না।

map বাইন্ড করা যায় না, তাই পরিষ্কার করেন, শুধু যে চার্ট বদলাবে তার:

1. JSON খুলে steps-এ আপনার কোয়েরি খুঁজুন।
2. তার `columnMap`-এ স্ক্রল করে collapse করুন, ভেতরটা মুছে `null` লিখুন।
3. কোয়েরি ব্যবহার করা উইজেট পেতে কোয়েরির ID খুঁজুন।
4. সেখানেও একই করুন।

উইজেটই আসল জায়গা। কোয়েরির কপি আছে কারণ কেউ কোয়েরি আবার পেজে টানলে ডিজাইনার সেটি ব্যবহার করে। দুটোই পরিষ্কার করলে সমস্যা ফিরতে পারে না।

Salesforce গাইড উইজেটের দ্বিতীয় উপায় দেখায়: `columnMap`-এর বদলে খালি `columns` তালিকা। দুই ক্ষেত্রেই চার্ট নিজে ফিল্ড আবার ম্যাপ করে।
