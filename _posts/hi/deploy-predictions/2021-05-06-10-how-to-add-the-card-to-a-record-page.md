---
title: रिकॉर्ड पेज पर Einstein Predictions card जोड़ें
nav: पेज पर card जोड़ें
description: Einstein Predictions component को Lightning रिकॉर्ड पेज पर लगाएँ, सही प्रेडिक्शन चुनें, और सबसे पहले एक छोटे टेस्ट ग्रुप को दिखाएँ।
lang: hi
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/hi/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: end user को क्या दिखेगा
- at: 1945
  label: Daily Sales रिकॉर्ड खोलें
- at: 1972
  label: पेज एडिट करें
- at: 1997
  label: component ढूँढें
- at: 2010
  label: प्रेडिक्शन चुनें
- at: 2025
  label: स्कोर तुरंत दिखता है
- at: 2078
  label: पहले कुछ यूज़र को दिखाएँ
questions:
- q: आप Einstein Predictions component जोड़ते हैं पर अपना प्रेडिक्शन नहीं मिलता। क्या जाँचेंगे?
  a: प्रेडिक्शन उसी ऑब्जेक्ट पर deploy होना चाहिए जिसका पेज है। बिना ऑब्जेक्ट deploy हुआ प्रेडिक्शन वहाँ नहीं दिखता। यह भी देखें कि वह Model Manager में enabled है।
- q: rollout से पहले दस यूज़र के साथ प्रेडिक्शन कैसे टेस्ट करेंगे?
  a: Lightning पेज पर component visibility सेट करें, जैसे custom permission या profile से। बाकी सब को पेज बिना card के दिखता है।
links:
- title: 'Trailhead: नतीजे predict और बेहतर करें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
प्रेडिक्शन deploy हो गया है, पर यूज़र को अभी नहीं दिखता। admin उसे पेज पर जोड़ता है।

1. कोई Daily Sales रिकॉर्ड खोलें। लिस्ट खाली हो, तो view को recently viewed से all records करें।
2. gear आइकन पर क्लिक करें और **Edit Page** चुनें।
3. **Einstein Predictions** को पेज पर खींचें।
4. दाईं तरफ़ की properties में प्रेडिक्शन चुनें। नाम जाँचें, क्योंकि कई एक जैसे लग सकते हैं।
5. सेव करें, और Salesforce पूछे तो पेज activate करें।

card तुरंत स्कोर दिखाता है, वजहों और सुझावों के साथ। वह इन्हें पेज खुलने पर कैलकुलेट करता है। यह रखे गए फ़ील्ड जैसा नहीं है, जो दूसरे तरीके से भरता है।

पक्का नहीं कि मॉडल तैयार है? component की visibility सेटिंग से उसे कुछ लोगों को दिखाएँ। इसे अक्सर dark launch कहते हैं। आप feedback लेते हैं और accuracy देखते हैं, जबकि कोई और ऐसे नंबर की वजह से अपना काम नहीं बदलता जिस पर आपको अभी भरोसा नहीं।
