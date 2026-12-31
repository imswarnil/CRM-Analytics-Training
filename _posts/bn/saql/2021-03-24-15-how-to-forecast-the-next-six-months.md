---
title: 'SAQL timeseries: পরের ছয় মাসের ফোরকাস্ট'
description: ইতিহাস থেকে মেজারের ফোরকাস্ট করুন। length, seasonality ও prediction interval-এর মানে এবং তারিখে ফাঁক কেন সমস্যা, জানুন।
lang: bn
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: ফোরকাস্ট
icon: chart-spline
permalink: "/bn/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: কম্পেয়ার টেবিল বা SAQL-এ ফোরকাস্ট
- at: 1150
  label: ফাংশনটি কী করে
- at: 1178
  label: 'length: কত দূর সামনে'
- at: 1192
  label: 'seasonality: পুনরাবৃত্ত প্যাটার্ন'
- at: 1230
  label: Prediction interval
- at: 1267
  label: কিছু ইতিহাস লুকান
questions:
- q: মাসিক ডেটায় seasonality=12 মানে কী?
  a: প্যাটার্নটি প্রতি বারো মাসে ফিরে আসে, অর্থাৎ বার্ষিক চক্র। কোয়ার্টারে ৪ নেবেন। শূন্য মানে কোনো seasonality নেই।
- q: ৯৫ prediction interval থেকে কী পান?
  a: দুটি বাড়তি কলাম, ফোরকাস্টের চারপাশে ওপরের ও নিচের সীমা। চওড়া ব্যান্ড বলে ফোরকাস্ট অনিশ্চিত।
- q: সিজনাল ফোরকাস্টের কত ইতিহাস লাগে?
  a: অন্তত দুটি পূর্ণ চক্র। বার্ষিক প্যাটার্নের মাসিক ডেটায় ২৪ মাস।
snippets:
- title: ৯৫% ব্যান্ডসহ ছয় মাস সামনে
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'SAQL গাইড: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` মেজারের আগের মান দেখে রেখাটি সামনে বাড়ায়। কম্পেয়ার টেবিলে সেট করা যায়, তাই হাতে লেখা খুব কমই লাগে। তবু সেটিংসগুলো জানা কাজে লাগে।

- **length**: কত সময়কাল ফোরকাস্ট করবে। মাসিক ডেটায় ৬ মানে ছয় মাস।
- **seasonality**: প্যাটার্ন ফিরে আসতে কত সময়কাল লাগে। বার্ষিক প্যাটার্নের মাসিক ডেটায় ১২। প্যাটার্ন না থাকলে ০, বা বাদ দিয়ে ফাংশনকে বাছতে দিন।
- **predictionInterval**: ৮০ বা ৯৫। ওপরের ও নিচের সীমা যোগ করে।

তারিখে কোনো ফাঁক থাকা চলবে না। কোনো মাস না থাকলে আগে `fill` দিয়ে যোগ করুন।

চলতি মাস শেষ না হলে `ignoreLast` true দিন। নইলে আধা মাস হঠাৎ পতনের মতো দেখায়।

ফাংশনটি পুরো ইতিহাস ব্যবহার করে। শুধু সাম্প্রতিক মাস দেখাতে ফোরকাস্টের পরে ফিল্টার করুন, আগে নয়।

পূর্ণ ফোরকাস্টের জন্য CRM Analytics Growth বা Plus লাইসেন্স লাগে। না থাকলে একটিমাত্র সময়কাল পান।
