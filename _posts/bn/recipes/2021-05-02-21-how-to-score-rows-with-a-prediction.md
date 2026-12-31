---
title: রেসিপিতে Discovery Predict দিয়ে রো স্কোর
nav: Discovery Predict
description: ডেটাসেটের প্রতি রোতে Einstein Discovery প্রেডিকশন যোগ করুন। ডিপ্লয় করা প্রেডিকশন বাছুন, ফিল্ড ম্যাপ করুন, কত কারণ চান দিন।
lang: bn
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/bn/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: প্রেডিকশনসহ রেসিপি
- at: 41
  label: ফিল্ড ম্যাপ করুন
- at: 65
  label: শীর্ষ predictor ও উন্নতি
- at: 97
  label: ধাপগুলো সংক্ষেপে
questions:
- q: রেসিপিতে Discovery Predict ব্যবহারের আগে কী লাগে?
  a: একটি ডিপ্লয় করা প্রেডিকশন, আর মডেলের প্রত্যাশিত প্রতি ফিল্ডের কলাম। নাম আলাদা হলে ম্যাপিং ধাপে যুক্ত করেন।
- q: রেকর্ড পেজে প্রেডিকশন থাকতে রেসিপিতে রো স্কোর করবেন কেন?
  a: রেকর্ড পেজ একটি রেকর্ডে সাহায্য করে। ডেটাসেটে স্কোর থাকলে সব রেকর্ড সর্ট, ফিল্টার ও চার্ট করা যায়, যেমন সবচেয়ে ঝুঁকিতে থাকা ডিল।
links:
- title: 'Salesforce Blogger: রেসিপিতে predict নোড'
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Einstein Discovery-র প্রেডিকশন থাকলে রেসিপি প্রতি রোতে তা প্রয়োগ করে স্কোরকে সাধারণ ফিল্ড হিসেবে সেভ করতে পারে।

1. যে ডেটাসেট স্কোর করতে চান লোড করুন।
2. Transform নোড যোগ করে **Discovery Predict** বাছুন।
3. ডিপ্লয় করা প্রেডিকশনটি নিন।
4. ফিল্ড ম্যাপ করুন। উদাহরণের মডেল পাঁচটি চায়, যেমন item, month ও promotion। নাম একই হলেও প্রতি জোড়া যাচাই করুন।
5. কতটি শীর্ষ predictor যোগ করবেন বাছুন, সর্বোচ্চ তিন, আর উন্নতি যোগ করবেন কি না। উন্নতি সব ধরনের মডেলে কাজ করে না।
6. Apply-তে ক্লিক করে আউটপুট নোড যোগ করুন।

নতুন কলাম হলো স্কোর, তাতে প্রভাবসহ প্রধান কারণ, আর সাজেস্ট করা কাজ।

ড্যাশবোর্ড দেখালে তবেই কারণ যোগ করুন। প্রতিটি আরও কলাম আনে।

স্কোর শেষ রানের মতো পুরোনো। মডেল বা ডেটা বদলালে কেউ সংখ্যা ব্যবহারের আগে রেসিপি আবার চালান।
