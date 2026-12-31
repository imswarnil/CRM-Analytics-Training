---
title: রেসিপিতে forecast, cluster ও pivot
nav: Forecast, cluster, pivot
description: ফর্মুলার বাইরেও রেসিপি sentiment ধরে, অনুপস্থিত মান পূরণ করে, মেজার forecast করে, রো cluster ও pivot করে।
lang: bn
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/bn/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: Sentiment ও অনুপস্থিত মান
- at: 148
  label: time series দিয়ে forecast
- at: 176
  label: একই রকম রো cluster
- at: 201
  label: Aggregate নোডে pivot
- at: 214
  label: আরও কোথায় পড়বেন
questions:
- q: Aggregate নোডে pivot কী করে?
  a: ফিল্ডের মানগুলো কলাম করে। যেমন প্রতিটি রিজিয়ন amount-এর যোগফলসহ নিজের কলাম পায়, আর প্রতি মাসে তবু এক রো।
- q: cluster ট্রান্সফরমেশন কীসের জন্য?
  a: আপনার বাছা কলামে একই রকম রো গ্রুপ করে প্রতি রোতে গ্রুপ লেখে। সাধারণ ব্যবহার আগে সংজ্ঞা না দেওয়া কাস্টমার সেগমেন্ট।
links:
- title: 'Salesforce Blogger: তিন ধাপে Clustering'
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
কিছু ট্রান্সফরমেশন মেশিন লার্নিং ব্যবহার করে আর কোড লাগে না।

- **Detect Sentiment** টেক্সট কলাম পড়ে স্কোর দেয়, বা পজিটিভ, নেগেটিভ বা নিরপেক্ষ লেবেল করে। শুধু ইংরেজি সমর্থন করে।
- **Predict Missing Values** সম্পর্কিত কলাম দেখে টেক্সট কলামের ফাঁক পূরণ করে।
- **Time Series Forecasting** মেজারের ভবিষ্যৎ মান যোগ করে, যেমন পরের কোয়ার্টারের বিক্রি। তারিখ লাগে।
- **Cluster** একই রকম রো একত্র করে প্রতিটিতে গ্রুপ লেখে। সেগমেন্ট খুঁজতে ব্যবহার করুন।

**Pivot** আলাদা। এটি **Aggregate** নোডের একটি অপশন, **Group Columns** নামে, আর ফিল্ডের মানগুলো কলাম করে। সর্বোচ্চ দুটি ফিল্ড ব্যবহার করা যায়। কম মানের ফিল্ড বাছুন, কারণ প্রতিটি মান কলাম যোগ করে।

ভিডিওতে শেষ তিনটি তখনো পাইলটে। সবগুলো Summer '21-এ সাধারণভাবে পাওয়া যায়, তাই আর Salesforce-কে চাইতে হয় না।

প্রেডিক্ট করা মানে স্পষ্ট লেবেল দিন, কারণ forecast একটি অনুমান।
