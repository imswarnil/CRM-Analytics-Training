---
title: ড্যাশবোর্ড JSON কীভাবে পড়বেন
description: CRM Analytics ড্যাশবোর্ডের পেছনের JSON খুলুন, তার উইজেট, কোয়েরি, গ্লোবাল ফিল্টার ও connected data sources খুঁজুন, যেখানে বাইন্ডিং যায়।
lang: bn
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: ড্যাশবোর্ড JSON
icon: braces
permalink: "/bn/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: ড্যাশবোর্ডের JSON খুলুন
- at: 77
  label: ড্যাশবোর্ড লোড হলে কী হয়
- at: 126
  label: লাইভ সোর্সে যাওয়া কোয়েরি
- at: 230
  label: আসল ড্যাশবোর্ড ফাইল ঘুরে দেখা
- at: 283
  label: step ও widget
- at: 333
  label: উইজেট কীভাবে কোয়েরির নাম দেয়
questions:
- q: চার্ট ভুল ডেটা দেখালে ড্যাশবোর্ড JSON-এ কোথায় দেখবেন?
  a: আগে উইজেটটি খুঁজে তার step প্রপার্টি পড়ুন। তারপর steps-এ সেই নাম খুঁজুন, যেখানে কোয়েরি, ফিল্টার ও টাইপ আছে।
- q: step ও widget-এর পার্থক্য কী?
  a: step হলো ডেটা আনা কোয়েরি। widget হলো ইউজার যা দেখেন, যেমন চার্ট বা টেবিল, আর তা একটি step-এর দিকে নির্দেশ করে।
- q: ড্যাশবোর্ড JSON-এ গ্লোবাল ফিল্টার কীভাবে চিনবেন?
  a: এটি state নোডের স্তরের filters অংশে থাকে, কোনো একটি step-এর কোয়েরির ভেতরে নয়।
snippets:
- title: ড্যাশবোর্ড ফাইলের অংশ
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: ড্যাশবোর্ড JSON ডেভেলপার গাইড
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
প্রতিটি ড্যাশবোর্ড JSON ফাইল হিসেবে রাখা হয়। এডিট মোডে Ctrl+E, বা Mac-এ Cmd+E চেপে খুলুন। ড্যাশবোর্ডের এডিট অ্যাক্সেস লাগে।

বাইন্ডিংয়ের জন্য এই অংশগুলো গুরুত্বপূর্ণ:

- **steps**: কোয়েরি। স্ক্রিনে এখন "query" লেখা, তবে ফাইলে এখনো "step"।
- **widgets**: চার্ট, টেবিল, toggle ও টেক্সট, প্রতিটির নিজস্ব সেটিংস।
- **filters**: ড্যাশবোর্ডের গ্লোবাল ফিল্টার।
- **dataSourceLinks**: ডেটাসেটের মধ্যে কানেকশন।
- **datasets**: ব্যবহৃত প্রতি ডেটাসেটের নাম ও ID।

উইজেট ডেটা রাখে না। এর step প্রপার্টি একটি কোয়েরির নাম দেয়, আর সেই নাম steps-এর সঠিক জায়গায় নিয়ে যায়। বেশিরভাগ বদল এই ছোট খোঁজ দিয়ে শুরু।

লেবেল, সংখ্যা ফরম্যাট ও রং ডেটাসেটের XMD থেকেও আসতে পারে, তাই এই ফাইলে সব পাবেন আশা করবেন না।

JSON বদলানোর আগে ড্যাশবোর্ড সেভ করুন। একটি হারানো কমাই ভাঙার জন্য যথেষ্ট।
