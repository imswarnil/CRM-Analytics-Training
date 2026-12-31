---
title: ডেটাফ্লো schema দিয়ে লুকানো ফিল্ড দেখান
description: flatten নোডের Roles ও RolePath ডিফল্টে লুকানো। দেখাতে ডেটাফ্লো JSON-এ schema অংশ যোগ করুন, আর আগে ফাইলের ব্যাকআপ নিন।
lang: bn
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema ও JSON ব্যাকআপ
icon: braces
permalink: "/bn/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: সেলস অ্যাপে flatten
- at: 1238
  label: Roles ও RolePath কেন লুকানো
- at: 1276
  label: schema অংশ কী করে
- at: 1303
  label: JSON প্রিভিউ করুন
- at: 1325
  label: আগে ব্যাকআপ ডাউনলোড করুন
questions:
- q: রোল হায়ারার্কি flatten করলেন কিন্তু লেন্সে Roles ফিল্ড নেই। কেন?
  a: flatten তার দুটি আউটপুট ফিল্ড system field হিসেবে বানায়, যা ইন্টারফেস লুকায়। schema অংশে তাদের isSystemField false করে ডেটাফ্লো আবার চালান।
- q: প্রোডাকশনের ডেটাফ্লো বদলানোর আগে কী করেন?
  a: তার JSON ফাইল ডাউনলোড করুন। বদলে কিছু ভাঙলে সেই ফাইল আপলোড করলেই চালু ভার্সনে ফেরেন।
snippets:
- title: flatten ফিল্ড দৃশ্যমান করুন
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
সেলস টেমপ্লেট অ্যাপে একটি চালু flatten নোড আছে, তাই তার ডেটাফ্লো খুলে "Flatten" খুঁজুন।

রানের পর মনে হতে পারে ফেল করেছে, কারণ Roles ও RolePath লেন্সে দেখা যায় না। সেগুলো আছে। flatten সেগুলোকে system field চিহ্নিত করে, আর ইন্টারফেস তা লুকায়। security নিয়ম তবু ব্যবহার করতে পারে।

দেখাতে নোডে `schema` অংশ যোগ করুন। schema ফিল্ড কীভাবে বর্ণিত তা বদলায়, যেমন লেবেল বা লুকানো কি না। ডেটা বদলায় না। CSV-র সঙ্গে আপলোড করা মেটাডেটা ফাইলের একই ধারণা।

এই অংশটি সাধারণ নোড উইন্ডোতে নয়, JSON-এ পাবেন। ওপরের বোতামে JSON প্রিভিউ, ডাউনলোড ও আপলোড করা যায়।

প্রতিটি বদলের আগে ডাউনলোড করুন, ছোট হলেও। কয়েক সেকেন্ড লাগে, আর প্রোডাকশন ডেটাফ্লো বন্ধ হলে ফেরার দ্রুততম উপায়।
