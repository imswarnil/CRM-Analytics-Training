---
title: "Analytics Security User-এর কাজ কী"
description: "Security User রেসিপি প্রিভিউ চালায় এবং সিকিউরিটি প্রেডিকেটের জন্য ইউজার ফিল্ড পড়ে, যা ঠিক করে কে কোন রো দেখবে। এটি কখনো ডিলিট করবেন না।"
lang: bn
section: crm-analytics-setup
number: 4
slug: security-user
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
---
