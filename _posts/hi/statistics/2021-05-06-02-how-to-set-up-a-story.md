---
title: 'स्टोरी सेट करें: लक्ष्य, तारीख़ें और category'
nav: स्टोरी सेटिंग
description: क्या maximize करना है चुनें, सही date grouping लें, कोई अवधि छोड़ें, और स्टोरी बनाने से पहले तय करें कि दुर्लभ category का क्या हो।
lang: hi
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: "/hi/statistics/how-to-set-up-a-story/"
video: HqbInfF2-18
start: 128.1
end: 355.3
moments:
- at: 128
  label: retail सेल्स का उदाहरण
- at: 173
  label: स्टोरी बनाएँ और लक्ष्य रखें
- at: 219
  label: तारीख़ें कैसे ग्रुप करें, चुनें
- at: 274
  label: साल का कुछ हिस्सा छोड़ें
- at: 301
  label: दुर्लभ वैल्यू और Other ग्रुप
- at: 338
  label: बार का क्रम
questions:
- q: month की जगह month of year कब लेते हैं?
  a: जब कई साल हों और season टेस्ट करना हो। month of year हर नवंबर को साथ रखता है, जबकि month नवंबर 2017 और नवंबर 2018 को अलग।
- q: एक स्टोरी में एक टेक्स्ट कॉलम में कितनी अलग वैल्यू हो सकती हैं?
  a: हर कॉलम की limit 100 category है। नीचे रहने को दुर्लभ वैल्यू Other में रखें, या ऊँचा लेवल लें।
links:
- title: 'Trailhead: मॉडल बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
उदाहरण में शहर, प्रोडक्ट, promotion और discount के हिसाब से एक साल की रोज़ की सेल्स है। लक्ष्य daily quantity को maximize करना है।

1. Analytics Studio में डेटासेट का मेन्यू खोलें और स्टोरी बनाएँ।
2. कॉलम और दिशा चुनें, यहाँ maximize।
3. साफ़ नाम दें। आप कई वर्ज़न बनाएँगे, और "Story 3" बाद में कुछ नहीं बताता।

फिर कॉलम देखें।

**तारीख़ें** पहले महीने से ग्रुप होती हैं। दिन से 365 वैल्यू आती हैं, जो 100 की limit से ज़्यादा है। साल से यहाँ एक ही बार आता है। कई साल का डेटा हो, तो season टेस्ट करने को month of year या day of week आज़माएँ।

आप start और end date भी रख सकते हैं। इससे सिर्फ़ दिसंबर छोड़ने के लिए दूसरा डेटासेट बनाने से बच जाते हैं।

**टेक्स्ट कॉलम** अपनी वैल्यू रो की गिनती के साथ लिस्ट करते हैं। जो नहीं चाहिए उन्हें हटाएँ, फिर चुनें कि उनका क्या हो: उन्हें Other में साथ रखें, या रो हटा दें। ये अलग चुनाव हैं। रो हटाने से स्टोरी का हर average बदलता है।

आज बटन पर Create Model लिखा है, पर चुनाव मिलते-जुलते हैं।
