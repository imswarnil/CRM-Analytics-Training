---
title: इस तिमाही और पिछले साल के toggle कैसे जोड़ें
nav: तिमाही और साल के toggle
description: देखने वालों को इस तिमाही और पिछले साल की वही तिमाही के बीच बदलने दें। toggle क्वेरी बनाएँ, क्लोन करें और बटन गायब होने से रोकें।
lang: hi
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/hi/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: date period के toggle
- at: 132
  label: पहले क्वेरी बनाएँ
- at: 186
  label: बेज़रूरत वैल्यू छिपाएँ
- at: 213
  label: toggle विजेट पर डालें
- at: 237
  label: साल के लिए क्वेरी क्लोन करें
- at: 320
  label: बटन गायब होने से रोकें
- at: 345
  label: cells के बीच की जगह हटाएँ
questions:
- q: कुछ चुनने पर toggle के कुछ बटन गायब हो जाते हैं। कैसे ठीक करेंगे?
  a: toggle के पीछे की क्वेरी दूसरे विजेट से फ़िल्टर हो रही है। उस क्वेरी पर फ़ेसेटिंग के फ़िल्टर लगाना बंद करें, और सारे बटन रहेंगे।
- q: '"last year same quarter" जैसी वैल्यू कहाँ कैलकुलेट करें?'
  a: रेसिपी में, डेटासेट के फ़ील्ड के रूप में। तब toggle उसे सीधे इस्तेमाल कर सकता है, और हर डैशबोर्ड की एक ही परिभाषा रहती है।
snippets:
- title: तिमाही toggle के पीछे की रो
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: 'Trailhead: डैशबोर्ड फ़िल्टर करने वाले selector जोड़ें'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
रेसिपी ने पहले ही हर रो को current quarter, पिछले साल की वही तिमाही, या other मार्क कर दिया है। अब यूज़र को इसके बटन दें।

1. "Quarter selection" नाम की क्वेरी बनाएँ और उसे उस फ़ील्ड से ग्रुप करें।
2. उसी फ़ील्ड पर फ़िल्टर लगाएँ ताकि "other quarters" बाहर रहे। किसी को उसका बटन नहीं चाहिए।
3. कैनवस पर toggle विजेट खींचें और क्वेरी उस पर डालें।
4. साल के toggle के लिए क्वेरी क्लोन करें। नाम, ग्रुप और फ़िल्टर बदलें। फ़िल्टर अब भी तिमाही फ़ील्ड पर है, इसलिए उसे हटाकर नया जोड़ें।

प्रीव्यू में आज़माएँ। आपको दिक्कत दिखेगी: कोई तिमाही चुनें और साल के कुछ बटन गायब हो जाते हैं। दोनों toggle एक-दूसरे को फ़िल्टर करते हैं।

इसे रोकने के लिए हर toggle की क्वेरी खोलें और फ़ेसेटिंग के फ़िल्टर लगाना बंद करें। toggle अब भी चार्ट को फ़िल्टर करता है, पर कुछ भी toggle को फ़िल्टर नहीं करता।

रूप के लिए एक टिप: अगर यूज़र को विजेट के बीच की खाली जगह पसंद न हो, तो लेआउट की cell spacing ज़ीरो कर दें।
