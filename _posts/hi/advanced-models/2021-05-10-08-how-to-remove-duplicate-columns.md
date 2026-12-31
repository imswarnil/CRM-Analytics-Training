---
title: model improvements से दोहराए कॉलम कैसे हटाएँ
nav: दोहराए कॉलम ठीक करें
description: एक जैसी जानकारी वाले दो कॉलम एक असर को आधा-आधा बाँटते हैं। सुझावों से उन्हें ढूँढें, फिर खुद तय करें कि क्या हटाना है।
lang: hi
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: "/hi/advanced-models/how-to-remove-duplicate-columns/"
video: OIrIw3kVJ9c
start: 1010.1
end: 1169.6
moments:
- at: 1010
  label: एक प्रेडिक्शन में दो आधे असर
- at: 1040
  label: रन इतना लंबा क्यों चला
- at: 1065
  label: Chicago और Illinois का उदाहरण
- at: 1089
  label: improvements की लिस्ट खोलें
- at: 1132
  label: तय करें कि क्या हटाना है
questions:
- q: क्या दोहराए कॉलम हमेशा प्रेडिक्शन को खुद खराब करते हैं?
  a: 'आम तौर पर ज़्यादा नहीं, क्योंकि बँटे असर फिर भी जुड़ जाते हैं। नुकसान समझाने का होता है: हर कॉलम असल से कमज़ोर दिखता है, और रन के बीच नतीजे आसानी से बदलते हैं।'
- q: क्या टूल का हर कॉलम वाला सुझाव मान लेना चाहिए?
  a: नहीं। वह आँकड़े देखता है, आपका बिज़नेस नहीं। हूबहू कॉपी हटाएँ, पर उस कॉलम को हटाने से पहले सोचें जिस पर लोग कार्रवाई कर सकते हैं या जो कुछ अलग समझाता है।
links:
- title: 'Trailhead: मॉडल बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
स्टोरी से प्रेडिक्शन माँगें और बार देखें। Vertical और VCode दोनों लगभग एक जैसा छोटा असर दिखाते हैं, -0.35 और -0.31। असल में यह एक ही असर दो हिस्सों में कटा है।

इससे नंबर समझाना मुश्किल होता है। मान लें मॉडल Chicago को +5 और Illinois को +5 देता है। कोई पूछे कि Chicago के ग्राहक का क्या असर है, तो सही जवाब 10 है, क्योंकि Chicago, Illinois में है। एक नंबर अकेले पढ़ें, तो आप आधे से गलत हैं।

**Improvements** बटन ऐसी दिक्कतें आपके लिए लिस्ट करता है:

- VCode और vertical एक जैसे हैं
- region और account executive 99.9% मिलते हैं
- amount और promotion जुड़े हैं, शायद इसलिए कि प्रमोशन बड़ी डील पर जाते हैं

आज यही सलाह मॉडल पेज पर अलर्ट के रूप में दिखती है।

फ़ैसला अब भी आपका है। उदाहरण VCode हटाता है, क्योंकि vertical पढ़ने में आसान है। वह region, amount और promotion रखता है और नई स्टोरी बनाता है। अब दो अच्छे उम्मीदवार हैं, और उनकी तुलना का सही तरीका चाहिए।
