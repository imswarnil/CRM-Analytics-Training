---
title: রেসিপি সেভ, রান ও সময়সূচি
nav: রান ও সময়সূচি
description: আউটপুট নোড ও রান ছাড়া রেসিপি কিছু বানায় না। আউটপুট যোগ করুন, Save and Run দিন, Monitor-এ অনুসরণ করে সময়সূচি দিন।
lang: bn
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/bn/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: আউটপুট নোড যোগ করুন
- at: 1625
  label: Save and Run
- at: 1637
  label: Monitor-এ জব অনুসরণ করুন
- at: 1664
  label: রেসিপি মেনু থেকে সময়সূচি দিন
questions:
- q: Save ও Save and Run-এর পার্থক্য কী?
  a: Save শুধু ধাপগুলো রাখে। Save and Run জবও শুরু করে, আর সেই জব ডেটাসেট তৈরি বা প্রতিস্থাপন করে।
- q: গতকাল রেসিপি বদলানো হলো কিন্তু ড্যাশবোর্ড আগের মতো। কী দেখবেন?
  a: বদলের পর রেসিপি চলেছে কি না ও সফল হয়েছে কি না Monitor-এ দেখুন। সেভ করা কিন্তু না চালানো রেসিপি পুরোনো ডেটাসেটই রাখে।
links:
- title: 'Trailhead: আপনার ডেটা প্রস্তুত করুন'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
এ পর্যন্ত সব ধাপ শুধু পরিকল্পনা। প্রিভিউ একটি স্যাম্পল দেখায়, আর কোনো ডেটাসেট এখনো নেই।

1. শেষ নোডের পরের প্লাস চিহ্নে ক্লিক করে **Output** বাছুন।
2. টাইপ **Dataset** রেখে স্পষ্ট নাম দিন। Apply-তে ক্লিক করুন।
3. **Save and Run** চেপে রেসিপির নাম দিন। শুধু **Save** কাজ রাখে কিন্তু কিছু শুরু করে না।
4. Data Manager-এ **Monitor** খুলে দেখুন জব চলছে, শেষ, নাকি ব্যর্থ।
5. রেসিপির তালিকায় গিয়ে আপনারটির পাশের মেনু খুলে সময়সূচি দিন।

ভাবুন এর আগে কী চলতে হবে। রেসিপি সিঙ্ক করা অবজেক্ট পড়লে ডেটা সিঙ্ক শেষের পর শুরু করুন। ডেটাসেট পড়লে সেটি বানানো জবের পরে।

notification-ও চালু করুন, যাতে ইউজারের আগে ব্যর্থতার খবর পান। ডেটাসেট শেষ সফল রানের ডেটা রাখে, আর পুরোনো সংখ্যা হুবহু নতুনের মতো দেখায়।
