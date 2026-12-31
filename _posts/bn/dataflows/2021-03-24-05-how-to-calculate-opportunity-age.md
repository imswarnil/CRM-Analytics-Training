---
title: ডেটাফ্লোতে অপরচুনিটির বয়স হিসাব
description: daysBetween দিয়ে ডিল কত দিন খোলা হিসাব করুন, শেষ রানের তারিখ যোগ করুন, নোড যুক্ত করে এরর ছাড়া ডেটাফ্লো চালান।
lang: bn
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: দিনে অপরচুনিটির বয়স
icon: calendar-clock
permalink: "/bn/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: সংখ্যার বয়স ফিল্ড বানান
- at: 918
  label: daysBetween তারিখ কীভাবে পড়ে
- at: 976
  label: precision, scale ও default মান
- at: 1010
  label: রানের তারিখ যোগ করুন
- at: 1058
  label: নতুন নোড যুক্ত করে চালান
questions:
- q: SAQL-এ খোলা অপরচুনিটির বয়স কীভাবে হিসাব করবেন?
  a: তৈরির তারিখ ও now() দিয়ে daysBetween ব্যবহার করুন। আগে তৈরির তারিখ কনভার্ট করুন, যেমন toDate(CreatedDate_sec_epoch)।
- q: সংখ্যা ফিল্ডে precision ও scale কী?
  a: precision হলো ফিল্ডে রাখা যায় এমন মোট অঙ্ক। scale তাদের কতটি দশমিকের পরে।
- q: নতুন তারিখ ফিল্ডে ডেটাফ্লো ফেল করল। আগে কী দেখবেন?
  a: তারিখ ফরম্যাট। মান যেভাবে লেখা তার সঙ্গে মিলতে হবে, সময় অংশ থাকলে সেটিসহ।
snippets:
- title: খোলা ও ক্লোজড ডিলের খোলা দিন
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: ডেটাফ্লো ট্রান্সফরমেশনের ওভারভিউ'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
ক্লোজড ডিলে তৈরির তারিখ থেকে ক্লোজ ডেট পর্যন্ত গুনুন। খোলা ডিলে তৈরির তারিখ থেকে আজ পর্যন্ত।

`daysBetween`-কে তারিখ দেওয়ার দুই উপায়। `_sec_epoch` দিয়ে শেষ হওয়া ফিল্ড ব্যবহার করতে পারেন, যা সংখ্যা হিসেবে তারিখ। বা নিজে টেক্সট কনভার্ট করতে পারেন, তখন ফরম্যাট হুবহু মিলতে হবে। তৈরির তারিখে সময় থাকে। ক্লোজ ডেটে থাকে না।

টাইপ Numeric দিন, পূর্ণ দিন চান বলে scale ০, আর default ০।

তৃতীয় ফিল্ড রানের সময় রাখে। ডেটা কত পুরোনো দেখাতে ড্যাশবোর্ডে রাখুন। তারিখ ফিল্ডে ফরম্যাট লাগে, আর এডিটর তা যাচাই করে না।

এবার নোড যুক্ত করুন। register নোড খুলে সোর্স বদলান, বা তীর টানুন, তবে সাবধানে কারণ delete বোতাম কাছে। প্রতিটি ছোট বদলের পর ডেটাফ্লো আপডেট করে চালান।
