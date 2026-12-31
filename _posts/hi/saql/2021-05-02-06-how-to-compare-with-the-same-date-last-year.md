---
title: SAQL में year to date बनाम पिछले साल की वही तारीख़
description: इस साल की अब तक की तुलना पिछले साल के उन्हीं दिनों से करें। दोनों date फ़िल्टर डिज़ाइनर से लिखवाएँ, फिर SAQL में एक end date बदलें।
lang: hi
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: पिछले साल की वही तारीख़
icon: calendar-check
permalink: "/hi/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: फ़िल्टर के पीछे का सवाल
- at: 1136
  label: कंपेयर टेबल में दो कॉलम
- at: 1165
  label: इस साल अब तक
- at: 1181
  label: पिछले साल के लिए क्लोन करें
- at: 1216
  label: SAQL में end date बदलें
questions:
- q: year to date की तुलना पूरे पिछले साल से करना भ्रामक क्यों है?
  a: पिछले साल में बारह महीने हैं और इस साल में सिर्फ़ कुछ। सेल्स बढ़ रही हों तब भी गिरती लगती हैं।
- q: SAQL में पिछला साल उसी दिन तक कैसे लिखेंगे?
  a: '"1 year ago" से "current day - 1 year" तक की range लें। पहले हिस्से का मतलब पिछले कैलेंडर साल की शुरुआत है।'
snippets:
- title: इस साल अब तक और पिछले साल के वही दिन
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'SAQL guide: समय पर आधारित फ़िल्टर'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"क्या हम पिछले साल से आगे हैं?" तभी सही सवाल है जब दोनों तरफ़ दिनों की संख्या बराबर हो। date फ़िल्टर आपको आज तक का यह साल दे सकता है, पर पिछले साल के उसी हिस्से को एक छोटा बदलाव चाहिए।

1. कंपेयर टेबल में amount के जोड़ से शुरू करें।
2. पहले कॉलम को close date से फ़िल्टर करें, इस साल से आज तक।
3. उसे क्लोन करें और कॉपी का फ़िल्टर पिछले साल पर रखें। यह सिर्फ़ एक ढाँचा है।
4. दोनों कॉलम को साफ़ नाम दें।
5. SAQL खोलें और दूसरी date range देखें। वह "1 year ago" से "1 year ago" तक चलती है, यानी पूरा पिछला साल।
6. अंत को `current day - 1 year` करें और क्वेरी चलाएँ।

relative तारीख़ें खुद खिसकती हैं, इसलिए चार्ट कल भी सही रहता है।

इन range में "1 year ago" पूरे कैलेंडर साल के लिए है। `current day - 1 year` से आपको ठीक वही दिन मिलता है।
