---
title: Cumulative capture rate, lift और Gini क्या हैं
nav: Gini और lift
description: 'cumulative capture चार्ट पढ़ें: सबसे अच्छे स्कोर वाली डील में कितनी जीत हैं, lift कैसे निकालें, और Gini coefficient किसकी तुलना करता है।'
lang: hi
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/hi/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: मॉडल मेट्रिक खोलें
- at: 26
  label: capture rate चार्ट पढ़ें
- at: 40
  label: capture rate से lift तक
- at: 66
  label: 60% डील से 80% जीत
- at: 92
  label: Gini coefficient
questions:
- q: सबसे ऊँचे स्कोर वाली 10% lead में 25% जीत हैं। lift कितना है?
  a: 2.5, यानी 25% को 10% से भाग। उस ग्रुप की lead के जीतने की संभावना यूँ ही चुनी lead से 2.5 गुना है।
- q: Gini coefficient 0 होने का क्या मतलब है?
  a: मॉडल रिकॉर्ड को संयोग से बेहतर क्रम नहीं देता। 1 एकदम सही क्रम है, जिसका असली डेटा में आम तौर पर मतलब है कि कोई कॉलम जवाब बता रहा है।
snippets:
- title: Lift और capture rate
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: मेरा मॉडल असल में कितना अच्छा है?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: मॉडल को परखें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
जब कई स्टोरी ठीक लगें, तो नंबरों से चुनें। स्टोरी के ऊपर दाईं तरफ़ का मेन्यू खोलें और model metrics चुनें।

पहला चार्ट cumulative capture rate है। सारी डील को स्कोर से सॉर्ट सोचें, सबसे अच्छी पहले। चार्ट दिखाता है कि हर कदम के बाद आपने असली जीत का कितना हिस्सा पा लिया।

- सबसे अच्छी 10% डील में 25% जीत हैं। 25 को 10 से भाग दें और **lift** 2.5 मिलता है।
- सबसे अच्छी 60% में लगभग 80% जीत हैं।

दूसरी लाइन सेल्स मैनेजर को आसानी से समझाई जा सकती है: सबसे कमज़ोर 40% डील छोड़ दें, तो आप करीब पाँचवाँ हिस्सा जीत खोते हैं।

**Gini coefficient** चार्ट को एक नंबर में बदल देता है। वह नापता है कि मॉडल बेतरतीब क्रम और एकदम सही क्रम के बीच कहाँ है। काम का मॉडल 0 और 1 के बीच होता है, और ज़्यादा बेहतर है।

Gini सिर्फ़ रिकॉर्ड के क्रम को परखता है। वह नहीं बताता कि कौन सा स्कोर "हाँ" गिना जाए। उसके लिए threshold चाहिए।
