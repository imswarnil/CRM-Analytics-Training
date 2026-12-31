---
title: 'Einstein Discovery के शब्द: छोटी शब्दावली'
nav: शब्दावली
description: binning, feature, outlier, strong indicator, collinearity, data leakage, segment और terminal state के आसान मतलब।
lang: hi
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/hi/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: डेटा तैयारी के शब्द
- at: 1840
  label: इनपुट, category और feature
- at: 1910
  label: Binning और ग्रेन
- at: 1943
  label: Outlier और strong indicator
- at: 1978
  label: Collinearity और leakage
- at: 2020
  label: प्रेडिक्शन के शब्द
questions:
- q: one-hot encoding क्या है, और क्या Einstein Discovery के लिए आपको यह करनी पड़ती है?
  a: वह टेक्स्ट कॉलम की हर वैल्यू को अपना yes या no कॉलम बनाती है, ताकि मॉडल उसे इस्तेमाल कर सके। Einstein Discovery यह आपके लिए करता है।
- q: मॉडल बनाने से पहले outlier के साथ क्या करना चाहिए?
  a: पहले देखें कि वे एरर हैं या असली। 10 लाख से नीचे की डील के बीच 2 करोड़ की तीन डील average खींच सकती हैं, इसलिए आप उन्हें फ़िल्टर कर सकते हैं या अलग मॉडल दे सकते हैं।
- q: मॉडल deploy करते समय field mapping क्या है?
  a: आप मॉडल के हर इनपुट को Salesforce फ़ील्ड से जोड़ते हैं। इनपुट गायब हों या गलत फ़ील्ड से map हों, तो स्कोर कम सटीक होता है।
links:
- title: 'Trailhead: Einstein Discovery को जानें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**डेटा तैयार करना**
- **Derived field:** जिसे आप बनाते हैं, जैसे duration या flag।
- **ग्रेन:** एक रो क्या दर्शाती है।

**बनाना**
- **इनपुट और आउटपुट:** वे फ़ील्ड जिनका असर हो सकता है, और वह नतीजा जिसे आप बदलना चाहते हैं।
- **Categorical variable:** टेक्स्ट कॉलम, जिसे CRM Analytics में डाइमेंशन कहते हैं।
- **Feature:** मॉडल का एक इनपुट। टेक्स्ट कॉलम में हर वैल्यू, जैसे एक रीजन, अपना feature गिना जाता है।
- **Binning:** नंबर को रेंज में रखना।
- **Outlier:** बाकियों से बहुत दूर की वैल्यू।
- **Strong indicator:** ऐसा फ़ील्ड जो लगभग जवाब बता देता है।
- **Collinearity:** दो इनपुट लगभग वही कहते हैं, जैसे district और postal code।
- **Data leakage:** इनपुट में घटना के बाद की जानकारी है।

**इस्तेमाल**
- **Segment:** अपने मॉडल वाला रिकॉर्ड का ग्रुप।
- **Terminal state:** वह पॉइंट जहाँ असली नतीजा पता है, जैसे बंद डील।

लोग अक्सर दूसरे ग्रुप के आख़िरी दो को मिला देते हैं। collinearity से वजहें अलग करना कठिन होता है। leakage से नए रिकॉर्ड के लिए पूरा मॉडल गलत हो जाता है।
