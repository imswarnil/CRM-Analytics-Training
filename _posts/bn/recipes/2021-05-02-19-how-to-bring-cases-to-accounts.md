---
title: কেস নম্বর ও কাউন্ট অ্যাকাউন্টে আনুন
nav: অ্যাকাউন্টে কেস
description: প্রতি কেসে 1-এর counter দিন, তারপর Lookup Multiple Values ব্যবহার করুন। প্রতি অ্যাকাউন্ট এক রো রেখে কেসের তালিকা ও মোট পায়।
lang: bn
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/bn/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: অ্যাকাউন্ট স্তরে কেস
- at: 586
  label: join কেন অ্যাকাউন্ট পুনরাবৃত্ত করে
- at: 640
  label: প্রতি কেসে counter যোগ
- at: 682
  label: কেস অ্যাকাউন্টের সঙ্গে যুক্ত করুন
- at: 711
  label: Lookup Multiple Values বাছুন
- at: 725
  label: অদরকারি ফিল্ড বাদ দিন
questions:
- q: রেসিপিতে multi-value lookup কোথায় সেট করেন?
  a: Join নোডে। টাইপ Lookup বেছে তারপর Lookup Multiple Values সিলেক্ট করুন।
- q: শুধু অ্যাকাউন্টপ্রতি কেস সংখ্যা লাগে। multi-value lookup কি সেরা উপায়?
  a: না। কেস অ্যাকাউন্ট ধরে অ্যাগ্রিগেট করে কাউন্ট লুকআপ করুন, যা হালকা। তালিকাও লাগলে, যেমন কেস নম্বরে অ্যাকাউন্ট ফিল্টার করতে, multiple values নিন।
snippets:
- title: 'Case Counter (আউটপুট টাইপ: number)'
  lang: text
  code: '1

    '
---
আপনি প্রতি অ্যাকাউন্টে এক রো চান, আর সেই রোতে তার কেস। দুটি কেসের অ্যাকাউন্টে join দুটি রো দেয়। single lookup এক রো রাখে কিন্তু একটি কেস আনে। multiple values-সহ lookup রো রেখে দুটোই আনে।

1. অ্যাকাউন্ট ও কেস লোড করুন।
2. কেসে প্রতি রোতে 1 ফেরত দেওয়া ফর্মুলা যোগ করুন। নাম "Case Counter"। এক অঙ্কের সংখ্যা।
3. অদরকারি সব কেস ফিল্ড বাদ দিন। অ্যাকাউন্ট ID, কেস নম্বর ও counter রাখুন।
4. অ্যাকাউন্ট বাঁয়ে রেখে কেস জয়েন করুন। **Lookup** বেছে অ্যাকাউন্ট ID-তে মেলান।
5. **Lookup Multiple Values** সিলেক্ট করে প্রিফিক্স "Cases" দিন।
6. আউটপুট নোড যোগ করে সেভ করে চালান।

counter আছে কারণ এই lookup সংখ্যাগুলো যোগ করে। 1-সহ পাঁচটি কেস 5 দেয়।

৩ নম্বর ধাপটিই মানুষ বাদ দেন। এই lookup ভারী, প্রতিটি বাড়তি ফিল্ড ধীর করে।
