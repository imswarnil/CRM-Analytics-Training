---
title: "Analytics Security User-এর কাজ কী"
description: "Security User রেসিপি প্রিভিউ চালায় এবং সিকিউরিটি প্রেডিকেটের জন্য ইউজার ফিল্ড পড়ে, যা ঠিক করে কে কোন রো দেখবে। এটি কখনো ডিলিট করবেন না।"
lang: bn
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Security User"
icon: lock
permalink: /bn/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "রেসিপি প্রিভিউ"
  - at: 265
    label: "রো-লেভেল সিকিউরিটি প্রেডিকেট"
  - at: 294
    label: "কাস্টম ইউজার ফিল্ডের অ্যাক্সেস"
questions:
  - q: "সিকিউরিটি প্রেডিকেট কী?"
    a: "ডেটাসেটের একটি ফিল্টার, যা ঠিক করে কোন ইউজার কোন রো দেখবে। যেমন, 'OwnerId' == \"$User.Id\" দিলে প্রত্যেকে শুধু নিজের রেকর্ড দেখেন।"
  - q: "Integration User ও Security User-এর মধ্যে পার্থক্য কী?"
    a: "Integration User Salesforce-এর ডেটা পড়ে CRM Analytics-এ আনে। Security User সিকিউরিটি প্রেডিকেটের জন্য User অবজেক্টের ফিল্ড পড়ে।"
snippets:
  - title: "সিকিউরিটি প্রেডিকেট: শুধু আমার নিজের রেকর্ড দেখাও"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "সিকিউরিটি প্রেডিকেট: আমার রেকর্ড, অথবা আমার রিজিয়নের রেকর্ড"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: CRM Analytics-এ ডেটা সিকিউরিটি"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Analytics Security User হলো Salesforce-এর তৈরি দ্বিতীয় বিশেষ ইউজার। ভিডিওতে এর দুটি কাজের কথা বলা হয়েছে।

প্রথমটি রেসিপি প্রিভিউ। রেসিপি বানানোর সময় প্রতিটি ধাপে স্যাম্পল রো দেখা যায়, আর Ziad জানান যে সেগুলো এই ইউজারই পড়ে।

দ্বিতীয় কাজটি বেশি গুরুত্বপূর্ণ: রো-লেভেল সিকিউরিটি। **সিকিউরিটি প্রেডিকেট** হলো ডেটাসেটের একটি ফিল্টার। এটি ডেটার একটি কলামকে, যিনি দেখছেন তাঁর একটি ফিল্ডের সঙ্গে মেলায়। এজন্যই দুজন একই ড্যাশবোর্ড খুললে একজন ১,০০০ রো দেখেন, অন্যজন ২,০০০।

মেলানোর জন্য CRM Analytics, Security User-এর মাধ্যমে User অবজেক্ট পড়ে। স্ট্যান্ডার্ড ইউজার ফিল্ড সঙ্গে সঙ্গেই কাজ করে। প্রেডিকেটে কাস্টম ফিল্ড থাকলে, যেমন ইউজারের রিজিয়ন, আগে Security User-কে সেই ফিল্ডের রিড অ্যাক্সেস দিন।

এই ইউজার কখনো ডিলিট করবেন না। শুরু করার জন্য "স্নিপেট" ট্যাবে দুটি প্রেডিকেট আছে। বাঁ দিকে ডেটাসেটের কলাম, ডান দিকে ইউজারের ফিল্ড।
