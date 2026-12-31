---
title: 'accuracy, precision ও recall: সঠিক থ্রেশহোল্ড দিন'
nav: Precision ও recall
description: থ্রেশহোল্ড দিলে তবেই স্কোর হ্যাঁ বা না হয়। accuracy, precision ও recall কীভাবে বদলায় এবং আপনার ব্যবসায় কোনটি মানায়, জানুন।
lang: bn
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/bn/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: যে তিন মেট্রিকে নজর দেবেন
- at: 156
  label: থ্রেশহোল্ড স্কোরকে হ্যাঁ বা না করে
- at: 169
  label: confusion matrix
- at: 196
  label: 'Precision: টাকা নষ্ট করবেন না'
- at: 261
  label: 'Recall: কোনো জয় ফসকাবেন না'
questions:
- q: কখন recall-এর চেয়ে precision বেশি জরুরি?
  a: যখন ভুল হ্যাঁ দামি, যেমন দামি উপহার বা ভিজিট। বাদ পড়া হ্যাঁ বেশি খারাপ হলে, যেমন জালিয়াতি বা চলে যেতে থাকা কাস্টমার, উচ্চ recall চান।
- q: থ্রেশহোল্ড বাড়ালে precision ও recall-এর কী হয়?
  a: recall কমে বা একই থাকে, কারণ কম রেকর্ড হ্যাঁ চিহ্নিত হয়। precision সাধারণত বাড়ে, কারণ শুধু সবচেয়ে নিশ্চিতগুলো থাকে।
- q: ৯৫% accuracy কেন খারাপ ফল হতে পারে?
  a: মাত্র ৫% কাস্টমার চলে গেলে, যে মডেল সবসময় "থাকবে" বলে সে ৯৫% সঠিক আর কাউকে খুঁজে পায় না। বিরল গ্রুপে recall ও precision-ও দেখুন।
snippets:
- title: ফর্মুলাগুলো
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: মডেল মূল্যায়ন করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: আমার মডেল আসলে কতটা ভালো?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
মডেল ০ ও ১-এর মধ্যে একটি স্কোর দেয়। কাজ করতে হ্যাঁ বা না লাগে, তাই থ্রেশহোল্ড বাছেন। এর ওপরের সবই হ্যাঁ।

confusion matrix তখন চারটি ক্ষেত্র গোনে: সঠিক হ্যাঁ, সঠিক না, ভুল হ্যাঁ ও ভুল না। তা থেকে তিনটি মেট্রিক আসে।

- **Accuracy** হলো সঠিক উত্তরের অংশ। উদাহরণে ০.৫৬ থ্রেশহোল্ড প্রায় ৭৪% দেয়।
- **Precision** জিজ্ঞেস করে আপনার হ্যাঁ উত্তরের কতগুলো সঠিক। থ্রেশহোল্ড খুব উঁচু দিলে প্রায় প্রতিটি বাছাই ভালো, কিন্তু মাত্র পাঁচটি ডিল বাছেন। দামি ক্যাম্পেইনে এটি মানায়।
- **Recall** জিজ্ঞেস করে আসল জয়ের কতগুলো খুঁজে পেলেন। থ্রেশহোল্ড নিচু দিলে প্রায় সবগুলো ধরেন, তবু আশাহীন ডিল বাদ যায়।

কোনো সেটিং সবার জন্য সেরা নয়। কমিশনে বেতন পাওয়া সেলস টিম পাঁচটি ডিলের তালিকা মানবে না। বাছার আগে জিজ্ঞেস করুন কোনটির খরচ বেশি, ভুল হ্যাঁ নাকি বাদ পড়া হ্যাঁ।

F1, F2 ও F0.5 আলাদা ওজনে precision ও recall-কে এক সংখ্যায় মেলায়।
