---
title: "ইউজারের CRM Analytics অ্যাক্সেস যাচাই"
description: "সেটআপে ইউজার খুলে দুটি তালিকা দেখুন, পারমিশন সেট লাইসেন্স অ্যাসাইনমেন্ট ও পারমিশন সেট অ্যাসাইনমেন্ট। ইউজারের দুটোই লাগবে।"
lang: bn
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "ইউজারের অ্যাক্সেস যাচাই"
icon: user-check
permalink: /bn/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "সেটআপে ইউজার খুলুন"
  - at: 457
    label: "লাইসেন্স দেখে নিন"
  - at: 487
    label: "পারমিশন সেট দেখে নিন"
questions:
  - q: "ইউজারের লাইসেন্স আছে, কিন্তু ড্যাশবোর্ড দেখতে পাচ্ছেন না। কী কী দেখবেন?"
    a: "প্রথমে পারমিশন সেট, তারপর অ্যাপটি ইউজারের সঙ্গে শেয়ার করা আছে কি না, তারপর ডেটাসেটের সিকিউরিটি প্রেডিকেট, যা সব রো লুকিয়ে ফেলতে পারে।"
  - q: "একসঙ্গে ২০০ জন ইউজারকে কীভাবে অ্যাক্সেস দেবেন?"
    a: "পারমিশন সেট খুলুন, Manage Assignments বেছে নিন এবং একসঙ্গে অনেক ইউজার সিলেক্ট করুন। তালিকা আরও বড় হলে Data Loader দিয়ে অ্যাসাইনমেন্ট লোড করুন।"
snippets:
  - title: "SOQL: এই ইউজারের কোন কোন লাইসেন্স আছে?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: এই ইউজারের কোন কোন পারমিশন সেট আছে?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
কেউ যদি বলেন অ্যানালিটিক্স তাঁর কাজ করছে না, তাঁর ইউজার রেকর্ড থেকে শুরু করুন।

1. সেটআপে Users খুলে ওই ব্যক্তির নামে ক্লিক করুন।
2. **Permission Set License Assignments** খুঁজুন। সেখানে CRM Analytics Plus থাকার কথা। ভিডিওর ইউজারের Sales Analytics লাইসেন্সও আছে, যা একটি তৈরি অ্যাপের জন্য, পুরো প্রোডাক্টের জন্য নয়।
3. **Permission Set Assignments** খুঁজুন। অ্যানালিটিক্স পারমিশনসহ অন্তত একটি সেট তালিকায় থাকার কথা।
4. একটি পারমিশন সেটে ক্লিক করুন, System Permissions খুলুন এবং নিচে স্ক্রল করে দেখুন কোন কোন অ্যানালিটিক্স পারমিশনে টিক দেওয়া। ডিফল্ট অ্যাডমিন সেটে বেশিরভাগই বাছা থাকে।

সবচেয়ে বেশি যা পাওয়া যায় তা হলো লাইসেন্স আছে, কিন্তু পারমিশন সেট নেই। শুধু লাইসেন্স যথেষ্ট নয়।

উল্টো সমস্যাটিও দেখুন। ডিফল্ট অ্যাডমিন সেট অ্যাসাইন করা সহজ, আর এতে অনেক বেশি নিয়ন্ত্রণ মেলে। যিনি শুধু দেখেন তাঁর কাছে এটি থাকলে ছোট একটি সেট দিয়ে বদলে দিন। ইউজার অনেক হলে ক্লিক করার চেয়ে "স্নিপেট" ট্যাবের কোয়েরি দ্রুত।
