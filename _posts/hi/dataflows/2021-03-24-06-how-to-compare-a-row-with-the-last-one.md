---
title: 'computeRelative: रो की तुलना पिछली रो से करें'
description: computeRelative ग्रुप की पिछली, अगली या पहली रो पढ़ता है। इससे पिछली stage, पिछला amount और दो स्नैपशॉट के बीच का बदलाव सेव करें।
lang: hi
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: computeRelative क्या करता है
icon: arrow-up-down
permalink: "/hi/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: एक ही रो या कई रो
- at: 1141
  label: First, previous, current और next
- at: 1170
  label: आम इस्तेमाल
- at: 1206
  label: हम कौन से फ़ील्ड बनाएँगे
- at: 1239
  label: स्नैपशॉट फ़ाइल अपलोड करें
questions:
- q: computeExpression और computeRelative में क्या फ़र्क है?
  a: computeExpression उसी रो के फ़ील्ड इस्तेमाल करता है। computeRelative सॉर्ट किए ग्रुप की दूसरी रो का वही फ़ील्ड पढ़ता है, जैसे पिछली या पहली।
- q: computeRelative का कोई बिज़नेस उदाहरण दें।
  a: दिखाना कि कौन सी डील पीछे गईं। हर डील की हर महीने की एक रो हो, तो वह पिछली stage और amount को मौजूदा के बगल में रख सकता है, ताकि बदलाव पर फ़िल्टर कर सकें।
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
कुछ सवालों को दो रो चाहिए। क्या यह डील पिछले महीने से बढ़ी? पहले किस stage में थी? computeExpression नोड सिर्फ़ एक रो देखता है। computeRelative नोड ऊपर-नीचे देख सकता है।

उसकी चार पोज़िशन हैं: मौजूदा रो, पिछली, अगली, और ग्रुप की पहली। "last" नहीं है, पर उल्टा सॉर्ट करके वह पा सकते हैं।

डैशबोर्ड में window फ़ंक्शन से ऐसा ही कर सकते हैं। फ़र्क यह है कि डेटाफ़्लो जवाब को साधारण कॉलम के रूप में सेव करता है। फिर आप उससे फ़िल्टर और ग्रुप कर सकते हैं।

एक्सरसाइज़ एक छोटी CSV फ़ाइल इस्तेमाल करती है। उसमें वही opportunity हैं, कुछ महीनों तक हर महीने एक बार सेव, उस समय की stage और amount के साथ। उससे हम तीन फ़ील्ड बनाएँगे:

1. पिछली stage।
2. amount बढ़ा, घटा या वही रहा।
3. प्रतिशत में बदलाव।

पहले फ़ाइल को डेटासेट के रूप में अपलोड करें और उसके बनने तक रुकें।
