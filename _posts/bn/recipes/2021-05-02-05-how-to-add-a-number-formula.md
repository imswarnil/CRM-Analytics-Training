---
title: সংখ্যার ফর্মুলা যোগ ও কলাম লুকান
nav: সংখ্যার ফর্মুলা
description: কাস্টম ফর্মুলায় এক অ্যামাউন্ট থেকে আরেকটি বিয়োগ করুন, precision ও scale দিন, Columns ট্যাবে অদরকারি ফিল্ড লুকান।
lang: bn
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/bn/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: তুলনার দুটি অ্যামাউন্ট
- at: 953
  label: কাস্টম ফর্মুলা লিখুন
- at: 989
  label: precision বাছুন
- at: 1030
  label: scale ও default মান
- at: 1068
  label: Columns-এ ফিল্ড লুকান ও দেখান
questions:
- q: কিছু রোতে Amount বিয়োগ InvoiceAmount খালি। কারণ কী?
  a: দুটি ফিল্ডের একটি null, যেমন লুকআপ মিল পায়নি। null-সহ হিসাব null দেয়, তাই শূন্য সঠিক মান হলে আগে null বদলান।
- q: রেসিপির ফিল্ড কোথা থেকে এল কীভাবে জানবেন?
  a: নোডের Columns ট্যাব খুলুন। প্রতিটি ফিল্ডের সোর্সসহ তালিকা দেয়, যা দুটি ইনপুটের একরকম নাম হলে কাজে লাগে।
links:
- title: 'Salesforce Blogger: CRM Analytics ডেটা প্ল্যাটফর্মের ভালো অভ্যাস'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
লুকআপ প্রতি রোতে দুটি অ্যামাউন্ট রেখেছে: Salesforce-এর আর ইনভয়েস ফাইলের। এবার পার্থক্য চান।

1. amount কলাম সিলেক্ট করে **Custom Formula** খুলুন।
2. ফিল্ডের নাম টাইপ শুরু করে সাজেশন থেকে বাছুন। বাইরের অ্যামাউন্ট বিয়োগ করুন।
3. আউটপুট টাইপ number দিন।
4. **precision**, মোট অঙ্কের সংখ্যা, আর **scale**, দশমিকের পরের অঙ্ক দিন।
5. ফিল্ডের নাম দিয়ে Apply-তে ক্লিক করুন।

বাস্তবসম্মত precision বাছুন। কোটি কোটি রোতে দরকারের বেশি অঙ্ক জায়গা খায়। কম হলে আরও খারাপ, কারণ বড় সংখ্যা আর ধরে না। সবচেয়ে বড় সম্ভাব্য মান ভেবে একটু জায়গা রাখুন।

**Columns** ট্যাবে সব ফিল্ড ও তাদের উৎস। কোনো ড্যাশবোর্ড ব্যবহার করবে না এমনগুলো লুকান। চূড়ান্ত ডেটাসেট থেকে বাদ যায়, তবে যেকোনো সময় আবার দেখানো যায়।
