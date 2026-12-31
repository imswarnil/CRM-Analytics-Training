---
title: 'Titanic एक्सरसाइज़: CSV लोड करें और डेटा जाँचें'
nav: Titanic डेटा लोड करें
description: Titanic CSV को CRM Analytics में लोड करें, सही फ़ील्ड टाइप रखें, और स्टोरी से पहले जाँचें कि दोनों आउटकम में काफ़ी रो हैं।
lang: hi
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: "/hi/einstein-discovery/how-to-load-the-titanic-data/"
video: ihmdSFf7-6Y
start: 4.1
end: 340.7
moments:
- at: 4
  label: Titanic फ़ाइल लें
- at: 43
  label: CSV से डेटासेट बनाएँ
- at: 100
  label: आउटकम टेक्स्ट के रूप में
- at: 145
  label: नंबर जो सिर्फ़ लेबल हैं
- at: 240
  label: स्टोरी से पहले explore करें
- at: 268
  label: क्या आउटकम संतुलित है?
questions:
- q: 1, 2 या 3 वाली passenger class डाइमेंशन क्यों होनी चाहिए?
  a: वह एक लेबल है। class को जोड़ने या उनका average लेने का कोई मतलब नहीं। postal code पर भी यही बात है।
- q: unbalanced डेटासेट क्या है, और समस्या क्यों है?
  a: एक आउटकम बहुत दुर्लभ है, जैसे 887 रो में 10। मॉडल के सीखने को कम है, और वह हमेशा आम नतीजा predict करके सटीक दिख सकता है।
links:
- title: 'Stanford CS109: 887 यात्रियों वाला Titanic डेटासेट'
  url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
यह एक्सरसाइज़ Titanic यात्रियों की एक public लिस्ट इस्तेमाल करती है। सवाल: किसके बचने की संभावना ज़्यादा थी?

1. Analytics Studio में डेटासेट बनाएँ और CSV फ़ाइल चुनें।
2. **Survived** देखें। raw फ़ाइल में वह 0 या 1 है। पहले CSV में No और Yes करें, ताकि वह दो वैल्यू वाले टेक्स्ट के रूप में पढ़ा जाए।
3. **Pclass** को डाइमेंशन करें। 1, 2 और 3 class के नाम हैं।
4. रिश्तेदारों की संख्या और fare को मेज़र रखें।
5. फ़ाइल अपलोड करें।

वीडियो age को भी डाइमेंशन करता है। आप उसे नंबर भी रख सकते हैं, और तब Einstein Discovery उम्र को रेंज में रखता है।

आगे, कुछ बनाने से पहले डेटासेट explore करें। Survived से ग्रुप करें: 545 यात्री मरे और 342 बचे, इसलिए दोनों नतीजों में काफ़ी रो हैं। gender और class भी देखें।

आम गलती है अपलोड के सुझाए फ़ील्ड टाइप पर भरोसा करना। वह अंक देखता है और मेज़र बना देता है, postal code के लिए भी।
