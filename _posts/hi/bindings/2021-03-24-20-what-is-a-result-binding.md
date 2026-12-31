---
title: 'Result बाइंडिंग: डिटेल से पेरेंट को वापस फ़िल्टर करें'
description: product family सिर्फ़ प्रोडक्ट डेटासेट में है। छिपी क्वेरी और result बाइंडिंग उसकी opportunity वापस भेजती है, ताकि opportunity चार्ट क्लिक मानें।
lang: hi
section: bindings
number: 20
slug: what-is-a-result-binding
nav: Result बाइंडिंग
icon: waypoints
permalink: "/hi/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: जब कनेक्शन काफ़ी नहीं होते
- at: 57
  label: product family सिर्फ़ प्रोडक्ट पर है
- at: 97
  label: पुल के रूप में छिपी क्वेरी
- at: 140
  label: 10,000 रो की लिमिट
questions:
- q: Connect Data Sources, product family का क्लिक opportunity चार्ट तक क्यों नहीं पहुँचा सकता?
  a: opportunity डेटासेट में product family फ़ील्ड नहीं है, इसलिए जोड़ने को कुछ नहीं। आपको ऐसा फ़ील्ड चाहिए जो दोनों डेटासेट में हो, जैसे opportunity ID।
- q: result बाइंडिंग के क्या खतरे हैं?
  a: वह सिर्फ़ अपनी क्वेरी की लौटाई रो भेजती है, इसलिए रो लिमिट लिस्ट को बिना चेतावनी काट सकती है। बहुत लंबी लिस्ट फ़िल्टर को फ़ेल या डैशबोर्ड को धीमा भी कर सकती है।
snippets:
- title: प्रोडक्ट डेटासेट पर छिपी क्वेरी
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: अलग डेटासेट की क्वेरी बाइंड करें
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
आपकी opportunity एक डेटासेट में हैं और प्रोडक्ट दूसरे में। दोनों को opportunity name या industry पर जोड़ना चलता है, क्योंकि दोनों डेटासेट में ये फ़ील्ड हैं। product family अलग है। वह सिर्फ़ प्रोडक्ट की तरफ़ है।

result बाइंडिंग दो हिस्सों में पुल बनाती है:

1. प्रोडक्ट डेटासेट पर छिपी क्वेरी, opportunity से ग्रुप की हुई। जब कोई "Accessories" पर क्लिक करता है, तो फ़ेसेटिंग सिर्फ़ accessories वाली opportunity छोड़ती है।
2. हर opportunity चार्ट पर एक फ़िल्टर जो result से opportunity की यह लिस्ट लेता है।

कमज़ोर कड़ी लिस्ट का साइज़ है। 10,000 से ज़्यादा वैल्यू नहीं चलेंगी। छिपी क्वेरी की लिमिट भी मायने रखती है: डिज़ाइनर में बनी क्वेरी आम तौर पर 2,000 रो पर रुकती है, इसलिए लिस्ट लंबी हो सकती हो तो लिमिट बढ़ाएँ।

बनाने से पहले पूछें कि यूज़र क्या चाहता है। अगर सवाल असल में प्रोडक्ट के बारे में है, तो प्रोडक्ट डैशबोर्ड का लिंक अक्सर बेहतर जवाब है।
