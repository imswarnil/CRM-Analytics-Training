---
title: हाँ या ना प्रेडिक्शन के लिए logistic regression
nav: हाँ या ना प्रेडिक्ट
description: जब नतीजा नंबर न होकर जीत या हार हो, तो logistic regression लगाएँ। जानें कि यह क्यों सही है, लक्ष्य कैसे सेट करें और नंबर कॉलम कैसे बाँटें।
lang: hi
section: advanced-models
number: 1
slug: what-is-logistic-regression
icon: toggle-right
permalink: "/hi/advanced-models/what-is-logistic-regression/"
video: OIrIw3kVJ9c
start: 6.7
end: 184.3
moments:
- at: 6
  label: जब नतीजा नंबर न हो
- at: 37
  label: सीधी लाइन क्यों फ़ेल होती है
- at: 77
  label: सेल्स का उदाहरण
- at: 114
  label: लक्ष्य Is Won = true रखें
- at: 141
  label: नंबरों को बकेट में बाँटें
questions:
- q: जीत या हार प्रेडिक्ट करने के लिए linear regression क्यों नहीं?
  a: सीधी लाइन की कोई सीमा नहीं, इसलिए वह 110% या 0% से कम भी बता सकती है। Logistic regression S आकार की कर्व देता है जो हमेशा 0 और 1 के बीच रहती है, इसलिए नतीजा संभावना की तरह पढ़ा जा सकता है।
- q: equal count और equal width बकेट में क्या फ़र्क है?
  a: equal count हर बकेट में लगभग बराबर रो रखता है, इसलिए हर औसत बराबर सबूत पर टिका है। equal width हर बकेट को बराबर नंबर रेंज देता है, पर रो की गिनती बहुत अलग हो सकती है।
links:
- title: 'Trailhead: मॉडल बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
बिज़नेस के कई सवालों के सिर्फ़ दो जवाब होते हैं। क्या हम यह डील जीतेंगे? क्या यह ग्राहक छोड़ देगा? ऐसे सवालों के लिए, जब आप हाँ या ना वाला कॉलम नतीजा चुनते हैं, तो Einstein Discovery default में logistic regression इस्तेमाल करता है।

यहाँ सीधी लाइन काम नहीं करती। पढ़ाई के घंटे और परीक्षा पास होने को सोचें: काफ़ी घंटों के बाद लाइन 100% से ज़्यादा का वादा करने लगेगी। logistic कर्व 0 और 1 के पास सपाट हो जाती है।

उदाहरण जीती हुई opportunity प्रेडिक्ट करता है:

1. opportunities डेटासेट से स्टोरी बनाएँ।
2. लक्ष्य बदलें। टूल पहले Amount सुझाता है, क्योंकि वह पहला कॉलम लेता है जो नतीजा बन सकता है।
3. **Is Won: true** को maximize करना चुनें। "false" को minimize करना गणित में वही है, पर इनसाइट पढ़ना मुश्किल होता है।

नंबर कॉलम लगभग बराबर रो वाले दस ग्रुप में काटे जाते हैं। शुरू में इसे ऐसे ही रखें। age जैसे कॉलम के लिए बराबर चौड़ाई वाले ग्रुप पढ़ने में आसान हो सकते हैं, पर तब कुछ बार में बहुत कम रो होती हैं।
