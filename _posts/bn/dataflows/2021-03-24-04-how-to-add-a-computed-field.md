---
title: 'computeExpression: ডেটাফ্লোতে ফিল্ড যোগ'
description: ডেটাফ্লোতে computeExpression নোড দিন, SAQL case দিয়ে সেলস স্টেজে সংখ্যা দিন, যাতে চার্ট আপনার টিমের বিক্রির ক্রমে সাজায়।
lang: bn
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: computed ফিল্ড যোগ
icon: calculator
permalink: "/bn/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: নোড কোথায় যাবে বাছুন
- at: 750
  label: নোডের নাম ও সোর্স দিন
- at: 764
  label: সোর্সের সঙ্গে merge মানে কী
- at: 790
  label: স্টেজ অর্ডার ফিল্ড লিখুন
- at: 846
  label: পেস্টের আগে SAQL পরীক্ষা করুন
questions:
- q: computeExpression নোডে Merge with source কী করে?
  a: চালু থাকলে আউটপুটে সব ইনপুট ফিল্ড ও নতুনগুলো। বন্ধ থাকলে শুধু নতুন ফিল্ড পরের নোডে যায়।
- q: case স্টেটমেন্ট ড্যাশবোর্ডে না রেখে ডেটাফ্লোতে কেন?
  a: ডেটা লোডের সময় একবার হিসাব হয়, আর প্রতিটি লেন্স ও ড্যাশবোর্ড একই নিয়ম ব্যবহার করে। ড্যাশবোর্ডে প্রতি কোয়েরিতে চলত ও বহু জায়গায় কপি হতো।
snippets:
- title: সেলস স্টেজে সংখ্যা দিন
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
computeExpression নোড একবারে একটি রো নিয়ে কাজ করে। এখানে প্রতিটি স্টেজের নামে সংখ্যা যোগ করে, কারণ চার্ট টেক্সট অক্ষর অনুযায়ী সর্ট করে, সেলস প্রসেস অনুযায়ী নয়।

1. register নোডের আগের শেষ নোডটি খুঁজে নাম মনে রাখুন। পরের ধাপে লাগবে।
2. compute expression নোড যোগ করে সেটিকে সোর্স করুন।
3. **Merge with source** চালু রাখুন, না হলে মূল ফিল্ডগুলো হারাবে।
4. একটি ফিল্ড যোগ করে টাইপ Text দিন আর একটি `case` expression পেস্ট করুন।
5. সেভ করুন।

যেসব augment-এর ফিল্ড ব্যবহার করেন নোডটি তার পরে রাখুন। অ্যাকাউন্ট জয়েনের আগে অ্যাকাউন্টের ফিল্ড থাকে না।

বাক্সটি আপনার SAQL যাচাই করে না। ভুল শুধু ডেটাফ্লো চললে ধরা পড়ে। আগে লেন্সের SAQL এডিটরে expression পরীক্ষা করে তারপর কপি করুন।

সবসময় একটি `else` লিখুন, যাতে পরের বছর যোগ হওয়া স্টেজও মান পায়।
