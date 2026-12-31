---
title: SAQL কখন দরকার?
description: SAQL হলো প্রতিটি CRM Analytics চার্টের পেছনের কোয়েরি ল্যাঙ্গুয়েজ। আগে কম্পেয়ার টেবিলে যতটা পারেন বানান, বাকিটুকুর জন্য SAQL লিখুন।
lang: bn
section: saql
number: 1
slug: when-do-you-need-it
nav: কখন SAQL লিখবেন
icon: lightbulb
permalink: "/bn/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: SAQL কী
- at: 28
  label: আগে কম্পেয়ার টেবিল দেখুন
- at: 70
  label: রানিং টোটাল, র‍্যাংক ও পরিবর্তন
- at: 125
  label: কোয়েরি কোথায় চলে
- at: 155
  label: অক্ষরগুলোর পূর্ণ রূপ
questions:
- q: SAQL লেখার আগে কী চেষ্টা করবেন?
  a: প্রথমে সাধারণ চার্ট, তারপর ফর্মুলা ও কলাম ফিল্টারসহ কম্পেয়ার টেবিল। মানটি যদি আলাদা রোর হয় এবং অনেক ড্যাশবোর্ডে লাগে, রেসিপিতে বানান।
- q: SAQL কোয়েরি কোথায় চলে?
  a: CRM Analytics কোয়েরি ইঞ্জিনে, যখন লেন্স বা ড্যাশবোর্ড ডেটা চায়। এটি ডেটাসেট বদলায় না।
snippets:
- title: সাধারণ বার চার্ট SAQL-এ দেখতে কেমন
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'SAQL গাইড: প্রথম কোয়েরি লিখুন'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL হলো Salesforce Analytics Query Language-এর সংক্ষিপ্ত রূপ। ক্লিক করে বানানো প্রতিটি চার্ট পেছনে SAQL হয়ে যায়। নিজে লেখা মানে সেই টেক্সট বদলানো।

কিছু লেখার আগে ধাপে ধাপে যান:

1. সাধারণ চার্টে কি প্রশ্নের উত্তর মেলে?
2. না হলে **কম্পেয়ার টেবিলে**? এতে আছে রানিং টোটাল, র‍্যাংক, আগের সময়ের থেকে পরিবর্তন, স্লাইডিং উইন্ডো ও প্রতিটি কলামের আলাদা ফিল্টার।
3. মানটি কি রেসিপিতে বানানো ডেটাসেটের ফিল্ড হওয়া উচিত?
4. তবু উত্তর না হলে SAQL ব্যবহার করুন।

তবুও কম্পেয়ার টেবিলে শুরু করুন। যেসব কলাম ও ফিল্টার পারেন বানান, তারপর SAQL ভিউ খুলুন। সঠিক ফিল্ড নাম ও ডেট ফিল্টার বিনা পরিশ্রমে পান, আর শুধু শেষ অংশটুকু বদলান।

কেউ ড্যাশবোর্ড খুললে বা ফিল্টার করলেই কোয়েরি আবার চলে। সবার জন্য একই এমন ভারী হিসাব ডেটা লোডের সময় একবারে করা ভালো।
