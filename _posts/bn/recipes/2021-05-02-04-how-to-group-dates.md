---
title: তারিখকে Last Year ও Last 30 Days-এ গ্রুপ
nav: তারিখ বাকেট
description: রেসিপিতে relative তারিখ বাকেটে রোকে Last Year বা Last 30 Days লেবেল দিন, ড্যাশবোর্ডে সহজ এক toggle লাগে। ওভারল্যাপ এড়ান।
lang: bn
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/bn/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: তারিখ রেঞ্জের toggle
- at: 686
  label: absolute বা relative রেঞ্জ
- at: 699
  label: গত বছরে লেবেল দিন
- at: 749
  label: রেঞ্জ ওভারল্যাপ করা চলবে না
- at: 799
  label: ৬০ থেকে ৩০ দিন আগে, শেষ ৩০ দিন
- at: 876
  label: অন্য তারিখ ও null
questions:
- q: absolute ও relative তারিখ বাকেটের পার্থক্য কী?
  a: absolute বাকেটের শুরু-শেষ তারিখ স্থির। relative বাকেট রেসিপি চলার দিন থেকে গোনা হয়, তাই নিজে এগোয়।
- q: relative তারিখ বাকেটের ফিল্ড গত সপ্তাহে ঠিক ছিল, আজ ভুল। কেন?
  a: লেবেল লেখা হয় রেসিপি চলার সময়। রেসিপি চলা বন্ধ হলে "Last 30 days" এখনো শেষ রানের আগের ৩০ দিন বোঝায়।
links:
- title: 'Salesforce Blogger: রেসিপিতে তারিখ সহজ করা'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
ইউজাররা তারিখ রেঞ্জের toggle পছন্দ করেন। রেসিপিতে প্রতিটি রোকে লেবেল দিন, toggle-কে শুধু একটি ফিল্ডের মান তালিকা করতে হয়।

ক্লোজ ডেট সিলেক্ট করে **Bucket**-এ ক্লিক করে **Relative** বাছুন। প্রতি রেঞ্জের শুরু ও শেষ দিন:

| লেবেল | একক | থেকে | পর্যন্ত |
| --- | --- | --- | --- |
| Last year | বছর | -1 | -1 |
| 60 to 30 days ago | দিন | -60 | -30 |
| Last 30 days | দিন | -29 | আজ |

এক ফিল্ডে বছর, কোয়ার্টার ও দিন মেশাতে পারেন। রেঞ্জ ওভারল্যাপ করা চলবে না, কারণ একটি রো একটিই লেবেল রাখে। "Current year" ও "Current quarter" একই ফিল্ডে ধরে না। তার জন্য দুটি ফিল্ড করুন। জানুয়ারির শুরুতে "Last 30 days" গত বছরেও পৌঁছায়, তাই সেটিও পরীক্ষা করুন।

বাকি তারিখ ও null-এও লেবেল দিন। রেসিপি রোজ চালানোর সময়সূচি দিন, না হলে লেবেল পুরোনো হয়।
