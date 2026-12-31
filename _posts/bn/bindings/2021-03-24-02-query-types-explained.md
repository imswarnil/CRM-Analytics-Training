---
title: 'কোয়েরি টাইপ: aggregateflex, saql, soql'
description: কোয়েরি টাইপ ঠিক করে বাইন্ডিং কীভাবে লিখবেন। ড্যাশবোর্ড JSON-এ aggregateflex, grain, saql, staticflex ও soql step চিনতে শিখুন।
lang: bn
section: bindings
number: 2
slug: query-types-explained
nav: কোয়েরি টাইপ
icon: layers
permalink: "/bn/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, compact form
- at: 444
  label: Grain, পুরোনো values টেবিল
- at: 469
  label: SAQL কোয়েরি
- at: 519
  label: নিজের মানের কাস্টম কোয়েরি
- at: 574
  label: Direct কোয়েরি ও Apex
- at: 674
  label: 'উদাহরণ: লগ-ইন ইউজার পড়ুন'
questions:
- q: compact-form কোয়েরি কী?
  a: আলাদা JSON প্রপার্টি হিসেবে রাখা কোয়েরি, যেমন measures, groups ও filters। ক্লিক করে চার্ট বানালে পান, আর সাধারণ টাইপ aggregateflex।
- q: কখন Apex step ব্যবহার করবেন?
  a: ডেটাসেট বা SOQL ডেটা দিতে না পারলে, যেমন অন্য API কল করতে বা জটিল লজিক চালাতে হলে। Apex REST ক্লাস ও তা দেখাশোনার ডেভেলপার লাগে।
- q: soql step কি ফেসেটিং-এ অংশ নেয়?
  a: না। এর ফল তবু অন্য কোয়েরি ফিল্টার করতে পারে, তবে সেই বাইন্ডিং নিজে লিখতে হয়।
snippets:
- title: একই প্রশ্ন compact form-এ
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: আর SAQL হিসেবে
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
কোয়েরি বাইন্ড করার আগে JSON-এ তার টাইপ দেখুন। টাইপ বলে মানের আকার কী হতে হবে।

- **aggregateflex** ক্লিক করে পাওয়া যায়। measures, groups ও filters আলাদা প্রপার্টি। একে compact form বলা হয়।
- **grain** একক রো টেবিলের পুরোনো টাইপ। পুরোনো ড্যাশবোর্ডে এখনো পাবেন।
- **saql** পুরো কোয়েরি এক লাইন টেক্সটে রাখে।
- **staticflex** কাস্টম কোয়েরি। মান নিজে টাইপ করেন, প্রায়ই toggle-এর জন্য। আগে static step বলা হতো।
- **soql** দেখছেন এমন মানুষের অ্যাক্সেসে সরাসরি Salesforce অবজেক্ট পড়ে।
- **apex** আপনার নিজের Apex ক্লাস কল করে।

শেষ উদাহরণ User অবজেক্টে একটি রেকর্ড চায়, লগ-ইন করা মানুষটি। বাইন্ডিং তখন সেই নাম দেখাতে পারে।

compact কোয়েরির বাইন্ডিং SAQL কোয়েরিতে কপি করলে প্রায়ই ফেল করে, কারণ একটি তালিকা আশা করে আর অন্যটি টেক্সট।
