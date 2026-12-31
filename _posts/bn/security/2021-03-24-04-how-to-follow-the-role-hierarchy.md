---
title: রোল হায়ারার্কিসহ সিকিউরিটি প্রেডিকেট
nav: রোল হায়ারার্কি
description: ম্যানেজারদের নিচের সবার রেকর্ড দেখতে দিন। flatten স্টেপ প্রতিটি ওনারের ওপরের সব রোলের তালিকা করে, প্রেডিকেট আপনারটি খোঁজে।
lang: bn
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/bn/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: আপনার রোল আছে পাথে
- at: 424
  label: সেলসের মানুষ কী দেখেন
- at: 436
  label: ম্যানেজার কী দেখেন
- at: 462
  label: সবচেয়ে ওপরের রোল কী দেখে
questions:
- q: ডেটাসেটে ম্যানেজারকে পুরো টিমের অপরচুনিটি কীভাবে দেখতে দেবেন?
  a: UserRole অবজেক্ট flatten করুন, যাতে প্রতিটি ওনারের ওপরের সব রোলের তালিকা থাকে, ডেটাসেটে যোগ করুন এবং প্রেডিকেটে সেই তালিকাকে $User.UserRoleId-র সঙ্গে তুলনা করুন।
- q: ডেটাফ্লোতে flatten কী কাজে ব্যবহার করেন?
  a: হায়ারার্কির জন্য, যেমন রোল। এটি স্তর ধরে ওপরে ওঠে এবং প্রতিটি রেকর্ডের সব প্যারেন্ট রাখে, ফিল্টারের জন্য multi-value ফিল্ড ও পড়ার মতো পাথ হিসেবে।
snippets:
- title: নিজের রেকর্ড, বা নিচের রোলের রেকর্ড
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: ডেটাফ্লোতে রোল হায়ারার্কি flatten করুন
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: 'Salesforce: Analytics সিকিউরিটি গাইড (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
ম্যানেজারের নিজের ও নিচের সবার রেকর্ড দেখা উচিত। শুধু ওনার পরীক্ষা করে তা হয় না, কারণ রো তার ওনারকে চেনে, ওনারের ম্যানেজারকে নয়।

তাই ডেটাসেটে আরেকটি ফিল্ড লাগে: ওনারের ওপরের সব রোলের তালিকা। **flatten** স্টেপ Salesforce রোল হায়ারার্কি থেকে এটি বানায়, আর জব ওনারের মাধ্যমে প্রতিটি রোতে যোগ করে।

প্রেডিকেটে তখন "or" দিয়ে জোড়া দুটি শর্ত:

- রোটি আমার, অথবা
- আমার রোল ওনারের ওপরের রোলের তালিকায় আছে।

একটি ছোট টিম ধরুন, যেখানে Zoe রিপোর্ট করেন Victor-কে আর Victor Maria-কে। Zoe শুধু নিজের ডিল দেখেন। Victor নিজের ও Zoe-র দেখেন। Maria-র নিজের কিছু নেই, তবু সব দেখেন, কারণ তাঁর রোল প্রতিটি ওনারের ওপরে।

প্রথম শর্তটি রাখুন। না থাকলে সেলসের মানুষ হয়তো নিজের ডিলই দেখতে পাবেন না।
