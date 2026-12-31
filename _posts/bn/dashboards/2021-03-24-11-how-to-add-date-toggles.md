---
title: এই কোয়ার্টার ও গত বছরের toggle যোগ করুন
nav: কোয়ার্টার ও বছরের toggle
description: দর্শককে এই কোয়ার্টার ও গত বছরের একই কোয়ার্টারে বদলাতে দিন। toggle কোয়েরি বানান, ক্লোন করুন, বোতাম উধাও হওয়া আটকান।
lang: bn
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/bn/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: তারিখের সময়কালের toggle
- at: 132
  label: আগে কোয়েরি বানান
- at: 186
  label: কারও না লাগা মান লুকান
- at: 213
  label: toggle উইজেটে ড্রপ করুন
- at: 237
  label: বছরের জন্য কোয়েরি ক্লোন করুন
- at: 320
  label: বোতাম উধাও হওয়া থামান
- at: 345
  label: সেলের ফাঁকা সরান
questions:
- q: কিছু সিলেক্ট করলে toggle-এর কিছু বোতাম হারায়। কীভাবে ঠিক করবেন?
  a: toggle-এর পেছনের কোয়েরি অন্য উইজেটে ফিল্টার হচ্ছে। সেই কোয়েরিতে ফেসেটিং থেকে ফিল্টার প্রয়োগ বন্ধ করুন, সব বোতাম থাকবে।
- q: '"গত বছরের একই কোয়ার্টার"-এর মতো মান কোথায় হিসাব করা উচিত?'
  a: রেসিপিতে, ডেটাসেটের ফিল্ড হিসেবে। তখন toggle সরাসরি ব্যবহার করতে পারে, আর প্রতিটি ড্যাশবোর্ড একই সংজ্ঞা পায়।
snippets:
- title: কোয়ার্টার toggle-এর পেছনের রো
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: 'Trailhead: ড্যাশবোর্ড ফিল্টার করা সিলেক্টর যোগ করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
রেসিপি আগেই প্রতিটি রোকে চলতি কোয়ার্টার, গত বছরের একই কোয়ার্টার বা অন্য হিসেবে চিহ্নিত করেছে। এবার ইউজারকে তার বোতাম দিন।

1. "Quarter selection" নামে কোয়েরি তৈরি করে সেই ফিল্ড ধরে গ্রুপ করুন।
2. একই ফিল্ড ফিল্টার করুন যাতে "অন্য কোয়ার্টার" বাদ যায়। এর বোতাম কারও লাগে না।
3. ক্যানভাসে toggle উইজেট টেনে কোয়েরিটি ড্রপ করুন।
4. বছরের toggle-এর জন্য কোয়েরি ক্লোন করুন। নাম, গ্রুপ ও ফিল্টার বদলান। ফিল্টার এখনো কোয়ার্টার ফিল্ডে, তাই সেটি সরিয়ে নতুন যোগ করুন।

প্রিভিউতে চেষ্টা করুন। একটি সমস্যা দেখবেন: একটি কোয়ার্টার বাছলে কিছু বছরের বোতাম উধাও। দুটি toggle একে অপরকে ফিল্টার করে।

থামাতে প্রতিটি toggle-এর কোয়েরি খুলে ফেসেটিং থেকে ফিল্টার প্রয়োগ বন্ধ করুন। toggle তবু চার্ট ফিল্টার করে, কিন্তু কিছু toggle-কে ফিল্টার করে না।

দেখতে ভালোর টিপ: উইজেটের ফাঁকা ইউজারদের পছন্দ না হলে লেআউটের সেল spacing শূন্য করুন।
