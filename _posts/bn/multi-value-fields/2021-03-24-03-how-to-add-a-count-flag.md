---
title: ডেটাফ্লোতে কেস রোতে কাউন্ট ফ্ল্যাগ যোগ করুন
nav: কাউন্ট ফ্ল্যাগ যোগ
description: প্রতিটি কেসে ১ মানের একটি ফিল্ড দিন। কেসগুলো অ্যাকাউন্টে যোগ হলে এই একগুলোর যোগফলই কেসের সংখ্যা।
lang: bn
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/bn/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'লক্ষ্য: প্রতি অ্যাকাউন্টে কেস'
- at: 319
  label: অ্যাকাউন্ট ও কেস লোড করুন
- at: 361
  label: compute expression যোগ করুন
- at: 402
  label: মান কেন সবসময় ১
- at: 444
  label: scale, default ও সেভ
questions:
- q: লুকআপ যদি শুধু সংখ্যা যোগ করতে পারে, চাইল্ড রেকর্ড কীভাবে গুনবেন?
  a: প্রতিটি চাইল্ড রোতে ১ মানের একটি নিউমেরিক ফিল্ড যোগ করুন। একগুলো যোগ করলে রো-র সংখ্যা পাওয়া যায়।
- q: ডেটাফ্লোতে computeExpression ও computeRelative-এর পার্থক্য কী?
  a: computeExpression এক রো-র ফিল্ড নিয়ে কাজ করে। computeRelative একই গ্রুপের অন্য রো দেখতে পারে, যেমন আগের মান।
snippets:
- title: ডেটাফ্লো নোড হিসেবে ফ্ল্যাগ
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
লক্ষ্য হলো অ্যাকাউন্টের এমন একটি ডেটাসেট, যেখানে প্রতিটি অ্যাকাউন্ট জানে তার কতগুলো কেস। লুকআপ সংখ্যা যোগ করতে পারে কিন্তু গুনতে পারে না, তাই আগে যোগ করার মতো কিছু দিই।

1. নতুন ডেটাফ্লো তৈরি করুন।
2. Accounts ডেটাসেট লোড করে এমন একটি **edgemart** নোড যোগ করুন, আর Cases-এর জন্য দ্বিতীয়টি। দুটোই Sales Analytics অ্যাপ থেকে আসে। API নাম দিয়ে খুঁজুন, যা লেবেল থেকে আলাদা হতে পারে।
3. cases-কে সোর্স করে একটি **computeExpression** নোড যোগ করুন।
4. একটি নিউমেরিক ফিল্ড যোগ করুন, যেমন `CaseCount`, এক্সপ্রেশন `1`।
5. scale 0 ও default 1 দিয়ে সেভ করুন।

এখন প্রতিটি কেস রোতে একটি এক আছে। অ্যাকাউন্ট A1-এর তিনটি কেস থাকলে তিনটি এক A1-এ এসে তিন হবে।

রেসিপিতে ফর্মুলা ফিল্ড দিয়ে একই কাজ করা যায়, অথবা ফ্ল্যাগ বাদ দিয়ে প্রতি অ্যাকাউন্টে রো গোনে এমন **Aggregate** নোড ব্যবহার করুন।
