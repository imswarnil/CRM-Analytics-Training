---
title: 'CRISP-DM: प्रेडिक्शन प्रोजेक्ट के छह स्टेप'
nav: CRISP-DM तरीका
description: CRISP-DM प्रेडिक्शन प्रोजेक्ट को बिज़नेस समझ से deployment तक छह स्टेप में बाँटता है। देखें हर स्टेप पर Einstein Discovery में क्या करें।
lang: hi
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: "/hi/einstein-discovery/what-is-crisp-dm/"
video: 8j8znCSR_SU
start: 134.6
end: 399.6
moments:
- at: 134
  label: बिज़नेस से शुरू करें
- at: 196
  label: CRISP-DM तरीका
- at: 247
  label: डेटा समझें और तैयार करें
- at: 277
  label: कई मॉडल बनाएँ
- at: 302
  label: deploy से पहले परखें
- at: 338
  label: कुछ यूज़र के साथ चुपचाप टेस्ट करें
questions:
- q: CRISP-DM के छह स्टेप क्या हैं?
  a: business understanding, data understanding, data preparation, modeling, evaluation और deployment। आप अक्सर किसी पिछले स्टेप पर लौटते हैं।
- q: प्रेडिक्शन का dark launch क्या है?
  a: मॉडल असली रिकॉर्ड पर चलता है, पर स्कोर सिर्फ़ कुछ लोग देखते हैं, या कोई नहीं। कुछ हफ़्तों बाद सबको देने से पहले आप predicted और असली नतीजे की तुलना करते हैं।
links:
- title: 'Trailhead: मॉडल को परखें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
CRISP-DM डेटा प्रोजेक्ट चलाने का पुराना और जाना-माना तरीका है।

1. **Business understanding।** सारी इच्छाओं को एक आउटकम तक घटाएँ।
2. **Data understanding।** देखें कौन से फ़ील्ड हैं और कौन से गायब।
3. **Data preparation।** सोर्स join करें और फ़ील्ड बनाएँ, आम तौर पर रेसिपी में।
4. **Modeling।** कई वर्ज़न चलाएँ और तुलना करें।
5. **Evaluation।** क्वालिटी जाँचें, हो सके तो data scientist के साथ।
6. **Deployment।** प्रेडिक्शन यूज़र को दें।

देखें कि इसमें से कितना कम मॉडल के बारे में है: सिर्फ़ स्टेप 4 और 5। बाकी इस पर टिका है कि आप बिज़नेस और उसका डेटा कितनी अच्छी तरह जानते हैं।

evaluation और deployment के बीच एक चुपचाप टेस्ट सोचें। कुछ अनुभवी यूज़र को स्कोर देखने दें, या background में रिकॉर्ड स्कोर करें, और कुछ हफ़्तों बाद जो सच में हुआ उससे तुलना करें।

deployment अंत नहीं है। बर्ताव बदलता है, और मॉडल पुराना होता है। Model Manager में उसकी accuracy पर नज़र रखें। कई टीम बनाने का प्लान करती हैं और यह हिस्सा भूल जाती हैं, और फिर किसी को पता नहीं चलता कि स्कोर कब सही होना बंद हुए।
