---
title: ড্যাশবোর্ড থেকে Salesforce রেকর্ড খুলুন
description: 'অপরচুনিটি নামে অ্যাকশন সেট করুন: অবজেক্ট, রেকর্ড ID-র ডেটাসেট ফিল্ড, আর ইউজার রেকর্ড খুলতে না কুইক অ্যাকশন চালাতে পারবেন তা বেছে নিন।'
lang: bn
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: রেকর্ড খুলুন
icon: external-link
permalink: "/bn/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: ইউজার যে ফিল্ডে ক্লিক করেন সেটি বাছুন
- at: 183
  label: কোন অবজেক্ট খুলবে বাছুন
- at: 197
  label: ডেটাসেটে রেকর্ড ID থাকতে হবে
- at: 223
  label: ডিসপ্লে ফিল্ড
- at: 247
  label: রেকর্ড খোলা বা কুইক অ্যাকশন চালানো
questions:
- q: অ্যাকশন কিছু খোলে না বা ভুল রেকর্ড খোলে। আগে কী যাচাই করবেন?
  a: অ্যাকশন সেটআপের রেকর্ড ID ফিল্ড দেখুন। তাতে আপনার বেছে নেওয়া অবজেক্টের ID থাকতে হবে, যেমন Opportunity-র জন্য Opportunity ID।
- q: রেকর্ডে অ্যাক্সেস ছাড়া ইউজার কি ড্যাশবোর্ড অ্যাকশন দিয়ে সেটি এডিট করতে পারেন?
  a: না। অ্যাকশন চলে ইউজারের নিজের Salesforce অ্যাক্সেস দিয়ে। Salesforce-এ রেকর্ডটি খুলতে বা এডিট করতে না পারলে অ্যাকশন তা বদলায় না।
snippets:
- title: অপরচুনিটি নামের সেটিংস
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
লক্ষ্য হলো: কেউ যখনই কোনো অপরচুনিটির নাম দেখবেন, সেই অপরচুনিটিতে যেতে পারবেন।

**Configure Actions**-এ Name ফিল্ড বেছে নিয়ে প্যানেলটি পূরণ করুন:

1. **Salesforce object**: যে ধরনের রেকর্ড খুলতে চান, এখানে Opportunity।
2. **Record ID field**: ডেটাসেটের যে ফিল্ডে ওই রেকর্ডের ID আছে, এখানে Opportunity ID।
3. **Display fields**: ইউজারকে কয়েকটি রেকর্ড থেকে বাছতে হলে কী দেখানো হবে। এখানে একটি নাম একটি অপরচুনিটিতেই যায়, তাই শুধু নামই যথেষ্ট।
4. **Open Salesforce record**: চালু করুন।
5. **Perform Salesforce actions**: অবজেক্টের সব কুইক অ্যাকশন অনুমোদন করুন, বা কয়েকটি বেছে নিন।

একাধিক অর্গের রেকর্ড এবং রো-র মানসহ কাস্টম URL-এর অপশনও আছে।

বেশিরভাগ ব্যর্থতা আসে ID থেকে। জায়গা বাঁচাতে রেসিপি যদি Opportunity ID বাদ দিয়ে থাকে, অ্যাকশনের খোলার মতো কিছু থাকে না। কোনো চার্টে না দেখালেও ID ফিল্ডটি ডেটাসেটে রাখুন।
