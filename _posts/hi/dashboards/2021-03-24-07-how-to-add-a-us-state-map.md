---
title: डैशबोर्ड में US state मैप कैसे जोड़ें
nav: US state का मैप
description: क्वेरी और चार्ट एक साथ बनाएँ, बार से मैप पर जाएँ, World Countries को US States करें और क्लिक के लिए auto zoom चालू करें।
lang: hi
section: dashboards
number: 7
slug: how-to-add-a-us-state-map
icon: map-pinned
permalink: "/hi/dashboards/how-to-add-a-us-state-map/"
video: pBkGxhKw5p4
start: 1150.0
end: 1318.2
moments:
- at: 1150
  label: चार्ट जोड़ने का आम तरीका
- at: 1184
  label: एक क्लिक में दो स्टेप
- at: 1196
  label: billing state के हिसाब से amount का जोड़
- at: 1224
  label: मैप चार्ट ढूँढें
- at: 1250
  label: मैप को US states करें
- at: 1291
  label: theme, बैकग्राउंड और legend
questions:
- q: आपने US states के लिए मैप चार्ट चुना और वह खाली है। क्या जाँचेंगे?
  a: मैप टाइप। वह world countries से शुरू होता है, इसलिए US states करें। फिर state फ़ील्ड की वैल्यू जाँचें।
- q: डैशबोर्ड में नया चार्ट जोड़ने का तेज़ तरीका क्या है?
  a: कैनवस पर चार्ट विजेट खींचें और उसके बीच का बटन दबाएँ। क्वेरी वहीं बनाएँ, Done दबाने पर वह विजेट से जुड़ जाती है।
---
ज़्यादातर समय आप क्वेरी पहले नहीं बनाएँगे। कैनवस पर चार्ट विजेट खींचें और उसके बीच का बटन दबाएँ। क्वेरी एडिटर खुलता है।

state के हिसाब से amount के मैप के लिए:

1. क्वेरी का नाम "Amount by state" रखें।
2. amount का जोड़ लें, billing state से ग्रुप करें।
3. चार्ट लिस्ट खोलें। सुझावों में पहले से मैप हो सकता है, क्योंकि वैल्यू state जैसी दिखती हैं। न हो, तो maps सेक्शन तक scroll करें।
4. formatting विकल्प खोलें और मैप सेटिंग ढूँढें। टाइप को world countries से **US states** करें।
5. **Auto Zoom** चालू करें और Done दबाएँ।

फिर विजेट को बाकियों जैसा स्टाइल दें: एक टाइटल, गहरे बैकग्राउंड के साथ गहरी theme, और कोई legend नहीं।

स्टेप 4 लोग भूल जाते हैं। world मैप default है, इसलिए states को उस पर जगह नहीं मिलती और क्वेरी सही होने पर भी मैप टूटा लगता है।
