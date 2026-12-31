---
title: कंपेयर टेबल में Period Over Period बदलाव कैसे निकालें
description: 'कंपेयर टेबल में महीने से महीने का बदलाव निकालें: क्लोन कॉलम एडिट करें, Period Over Period फ़ंक्शन चुनें और उसे प्रतिशत में दिखाएँ।'
lang: hi
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: पीरियड ओवर पीरियड
icon: percent
permalink: "/hi/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: क्लोन कॉलम एडिट करें
- at: 171
  label: सादे फ़ॉर्मूला में बड़े अक्षर लगते हैं
- at: 185
  label: नंबर, तारीख़ और टेक्स्ट के फ़ंक्शन
- at: 223
  label: तैयार विंडो फ़ंक्शन
- at: 249
  label: Period Over Period चुनें
- at: 262
  label: कौन सा नंबर फ़ॉर्मेट जीतता है
questions:
- q: SAQL में विंडो फ़ंक्शन क्या करता है?
  a: वह ग्रुप किए हुए रिज़ल्ट की रो पर कैलकुलेशन करता है, जैसे running total, rank या पिछली रो से बदलाव। इसमें over क्लॉज़ के साथ रो रेंज, partition और order दिया जाता है।
- q: Period Over Period कॉलम की पहली रो खाली क्यों होती है?
  a: तुलना के लिए उससे पहले कोई रो नहीं है, इसलिए रिज़ल्ट null है। उसे छिपाएँ, या अगर ज़ीरो सच में सही हो तो coalesce से बदलें।
- q: आपने डेटासेट फ़ील्ड का नंबर फ़ॉर्मेट बदला, पर कंपेयर टेबल पर असर नहीं हुआ। क्यों?
  a: कंपेयर टेबल के कॉलम में सेट किया फ़ॉर्मेट डेटासेट फ़ील्ड के फ़ॉर्मेट पर भारी पड़ता है। उसे कॉलम में ही बदलें।
snippets:
- title: SAQL में महीने से महीने का बदलाव
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: कॉलम के सादे फ़ॉर्मूला
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
कॉलम A में महीने के हिसाब से amount का जोड़ है और कॉलम B में उसका क्लोन। अब क्लोन को पिछले महीने से बदलाव में बदलें।

1. क्लोन कॉलम का मेन्यू खोलें और **Edit this Column** चुनें।
2. उसे नाम दें।
3. f(x) लिस्ट खोलें और **Period Over Period** चुनें।
4. मेज़र, month over month, और percentage change चुनें।
5. percent फ़ॉर्मेट चुनें और apply करें।

इसी पैनल में कॉलम के अक्षरों वाले सादे फ़ॉर्मूला भी चलते हैं, जैसे A/B या A-B। अक्षर बड़े (capital) होने चाहिए। इसमें नंबर, तारीख़ और टेक्स्ट के फ़ंक्शन भी हैं, और दूसरे तैयार फ़ंक्शन भी: running total, ग्रुप में rank, ग्रुप का percentage और sliding window।

यहाँ सेट किया फ़ॉर्मेट डेटासेट फ़ील्ड के साथ सेव फ़ॉर्मेट पर भारी पड़ता है, इसलिए गलत दिखे तो यहीं बदलें।

पहले महीने में कोई वैल्यू नहीं दिखती। यह सही है, क्योंकि उससे पहले कोई महीना नहीं है।
