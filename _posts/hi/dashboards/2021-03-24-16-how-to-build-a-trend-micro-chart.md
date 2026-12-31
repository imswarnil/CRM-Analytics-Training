---
title: प्रेडिक्टिव लाइन वाला ट्रेंड micro chart कैसे बनाएँ
nav: प्रोजेक्शन वाला ट्रेंड
description: महीने के हिसाब से जीती डील की छोटी timeline बनाएँ, सिर्फ़ लाइन रखें, और पुराने नतीजों को भविष्य की तारीख़ों से अलग करने को predictive line लगाएँ।
lang: hi
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/hi/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: ऊपर छोटे चार्ट
- at: 924
  label: Shift से दूसरे विजेट हट जाते हैं
- at: 949
  label: साल और महीने से ग्रुप करें
- at: 974
  label: सिर्फ़ जीती opportunity रखें
- at: 989
  label: timeline चार्ट चुनें
- at: 1018
  label: एक्सिस और टाइटल हटाएँ
- at: 1042
  label: predictive line जोड़ें
questions:
- q: क्या timeline चार्ट की predictive line कोई forecast कैलकुलेट करती है?
  a: नहीं। वह सिर्फ़ वह तारीख़ मार्क करती है जिसके बाद की वैल्यू भविष्य के रूप में बनती हैं। forecast के लिए SAQL में timeseries statement इस्तेमाल करें।
- q: micro chart में क्या होना चाहिए?
  a: एक मेज़र और उसकी दिशा। एक्सिस, legend और grid lines छोड़ें, और डिटेल वाले डैशबोर्ड का लिंक दें।
snippets:
- title: महीने के हिसाब से जीती opportunity
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: SAQL में timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
micro chart दिशा की एक छोटी तस्वीर है।

1. पेज के ऊपर एक चार्ट खींचें। जगह भरी हो, तो खींचते समय **Shift** दबाए रखें और दूसरे विजेट हट जाते हैं।
2. रो गिनें और उन्हें close date के साल और महीने से ग्रुप करें।
3. जीती opportunity पर फ़िल्टर करें।
4. timeline चार्ट चुनें। वह ग्रुप को असली तारीख़ मानता है, इसलिए महीने सही दिखते हैं।
5. Done दबाएँ। फिर एक्सिस टाइटल और y-एक्सिस की हर चीज़ हटाएँ।

**Predictive line** x-एक्सिस सेटिंग में है। वह एक तारीख़ लेती है, default में आज, और उसके बाद की वैल्यू अलग तरह से बनाती है। यहाँ कुछ कैलकुलेट नहीं होता। चार्ट बस दिखाता है कि बाद के पॉइंट अभी अंतिम नहीं, जैसे भविष्य की close date वाली डील।

चालू करें और कोई बदलाव न दिखे, तो तारीख़ आपके डेटा से बाहर है। वीडियो में डेटा पुराना है, इसलिए तारीख़ पीछे की जाती है।
