---
title: Advanced editor में बाइंडिंग कैसे बनाएँ
description: 'advanced editor से बाइंडिंग लिखवाएँ: सोर्स क्वेरी, डेटा और फ़ॉर्मेट चुनें, और चार्ट में कॉपी करने से पहले नतीजा जाँचें।'
lang: hi
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: बाइंडिंग एडिटर
icon: sliders-horizontal
permalink: "/hi/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: advanced editor खोलें
- at: 738
  label: हम क्या बदलना चाहते हैं
- at: 766
  label: सोर्स क्वेरी चुनें
- at: 822
  label: डेटा चुनें
- at: 865
  label: ग्रुपिंग के लिए column सही बैठता है
- at: 959
  label: selection और asObject
questions:
- q: advanced editor, डैशबोर्ड JSON की तुलना में क्या देता है?
  a: वह सिर्फ़ चुना विजेट और उसकी क्वेरी दिखाता है। आपके चुनावों से बाइंडिंग भी बनाता है और उसकी लौटाई वैल्यू दिखाता है, इसलिए सेव से पहले गलती दिख जाती है।
- q: selection पर जाने से पहले result देखना क्यों काम का है?
  a: result वे सारी वैल्यू दिखाता है जो सोर्स दे सकता है, इसलिए कॉलम और आकार जाँच सकते हैं। फिर असली बाइंडिंग के लिए उसे selection करें।
snippets:
- title: groups के लिए एडिटर की लिखी बाइंडिंग
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: Data serialization functions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
अब पूरी डैशबोर्ड फ़ाइल में ढूँढने की ज़रूरत नहीं। चार्ट चुनें और **Advanced Editor** खोलें। वह दो छोटे हिस्से दिखाता है, विजेट और उसकी क्वेरी, और आपके लिए बाइंडिंग बना सकता है।

1. **Create Interaction** चुनें।
2. सोर्स क्वेरी चुनें। प्रीव्यू उसकी रो दिखाता है, इसलिए पक्का कर सकते हैं कि वही सही है।
3. डेटा का प्रकार चुनें: cell, column या row। ग्रुपिंग के लिए column लें, क्योंकि property लिस्ट है।
4. फ़ील्ड चुनें, यहाँ `group_by`।
5. source को selection रखें, क्योंकि यूज़र क्लिक करेगा।
6. फ़ॉर्मेट object रखें।

हर स्टेप पर आपको बाइंडिंग और उसकी लौटाई वैल्यू दिखती है। यह देखने के लिए कि क्वेरी क्या देती है, result से शुरू करें और आख़िर में selection करें।

प्रीव्यू मदद के लिए है, फ़ैसले के लिए नहीं। वीडियो में वह string के डबल कोट्स नहीं दिखाता, इसलिए syntax को उस property से मिलाएँ जिसे बदल रहे हैं।
