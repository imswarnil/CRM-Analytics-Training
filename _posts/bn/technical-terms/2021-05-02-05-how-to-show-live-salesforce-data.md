---
title: SOQL স্টেপ দিয়ে লাইভ Salesforce ডেটা দেখান
nav: SOQL দিয়ে লাইভ ডেটা
description: SOQL স্টেপ সরাসরি Salesforce পড়ে, তাই পরের ডেটা জবের আগেই ড্যাশবোর্ড আজকের কেস দেখাতে পারে। এক-দুটি সংখ্যার জন্যই ব্যবহার করুন।
lang: bn
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/bn/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: ডেটাসেটের সংখ্যা পুরোনো হতে পারে কেন
- at: 456
  label: সরাসরি Salesforce-এ কোয়েরি
- at: 480
  label: পারফরম্যান্স খেয়াল রাখুন
questions:
- q: ড্যাশবোর্ডে গত এক ঘণ্টায় তৈরি কেস দেখাতে হবে। ডেটাসেট রিফ্রেশ হয় রাতে। কী পরামর্শ দেবেন?
  a: ওই একটি সংখ্যার জন্য SOQL স্টেপ যোগ করুন, যাতে সরাসরি Salesforce পড়ে। বাকিটা ডেটাসেটেই রাখুন, কারণ অনেক SOQL স্টেপ ড্যাশবোর্ড ধীর করে।
- q: SOQL স্টেপ ফেসেটিং-এ কেমন আচরণ করে?
  a: এটি ফেসেটিং সমর্থন করে না। অন্য কোথাও ক্লিকে ফল ফিল্টার করতে চাইলে বাইন্ডিং দিয়ে সিলেকশন পাঠাতে হবে।
snippets:
- title: আজ খোলা কেস গুনুন
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers: soql স্টেপ টাইপ'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
ডেটাসেট হলো একটি কপি। শেষ জব মধ্যরাতে চললে আজ সকালে খোলা কেস তাতে নেই। বেশিরভাগ চার্টের জন্য তা ঠিক আছে। "এই অ্যাকাউন্টে আজ খোলা কেস"-এর মতো সংখ্যার জন্য নয়।

**SOQL স্টেপ** এর সমাধান। এটি ডেটাসেট বাদ দিয়ে প্রতিবার ড্যাশবোর্ড লোডের সময় সরাসরি Salesforce-কে জিজ্ঞেস করে। কোয়েরি লেখা হয় SOQL-এ, যে ভাষা Salesforce ডেভেলপাররা ব্যবহার করেন, আর এটি থাকে ড্যাশবোর্ড JSON-এ।

ব্যবহারের আগে তিনটি জিনিস জানুন:

- কোয়েরির প্রতিটি ফিল্ড string, number বা group হিসেবেও তালিকায় থাকতে হবে।
- দর্শকের অবজেক্ট ও তার ফিল্ডে অ্যাক্সেস লাগে, আর তিনি শুধু সেই রেকর্ডই পান যা Salesforce তাঁকে দেখতে দেয়।
- এটি অন্য চার্টের সঙ্গে ফেসেট করে না।

এটি লাইভ সিস্টেমে কাজের চাপও দেয় এবং ডেটাসেট কোয়েরির চেয়ে ধীর। প্রতি ড্যাশবোর্ডে এক-দুটি ঠিক আছে। বেশিরভাগ চার্টে লাইভ ডেটা লাগলে Salesforce রিপোর্টই সম্ভবত ভালো টুল।
