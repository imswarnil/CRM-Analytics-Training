---
title: "Analytics Integration User-এর কাজ কী"
description: "CRM Analytics Salesforce-এর ডেটা পড়ে Integration User হিসেবে। তাকে কাস্টম অবজেক্ট ও ফিল্ডের রিড অ্যাক্সেস দিন এবং কখনো ডিলিট করবেন না।"
lang: bn
section: crm-analytics-setup
number: 3
slug: integration-user
icon: plug
permalink: /bn/crm-analytics-setup/integration-user/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "আপনার Salesforce ডেটা কে পড়ে"
  - at: 160
    label: "কাস্টম ফিল্ডের অ্যাক্সেস দিন"
  - at: 190
    label: "এর ভাষাই ঠিক করে ডেটার ভ্যালুর ভাষা"
questions:
  - q: "একটি ফিল্ড পড়তে না পারায় ডেটা সিঙ্ক ফেল করছে। সম্ভাব্য কারণ কী?"
    a: "Integration User-এর ওই ফিল্ডে রিড অ্যাক্সেস নেই। তাকে ফিল্ড-লেভেল অ্যাক্সেস দিন, তারপর আবার ডেটা সিঙ্ক চালান।"
  - q: "Integration User অনেক রেকর্ড পড়তে পারে। ডেটা গোপন রাখবেন কীভাবে?"
    a: "তার অ্যাক্সেস শুধু ঠিক করে কোন ডেটা ভেতরে আসবে। কে কী দেখবে তা সীমিত করতে অ্যাপ শেয়ারিং ও ডেটাসেটে রো-লেভেল সিকিউরিটি ব্যবহার করুন।"
---
