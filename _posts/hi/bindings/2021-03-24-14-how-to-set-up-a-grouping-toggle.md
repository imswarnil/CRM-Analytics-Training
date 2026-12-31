---
title: 'Dynamic grouping: toggle कैसे सेट करें'
description: 'ग्रुपिंग बदलने वाला चार्ट तैयार करें: चार्ट क्वेरी और फ़ील्ड API name वाली custom query बनाएँ, toggle जोड़ें और सेलेक्शन required रखें।'
lang: hi
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: ग्रुपिंग के लिए toggle
icon: toggle-left
permalink: "/hi/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: use case
- at: 95
  label: हम क्या बनाना चाहते हैं
- at: 126
  label: चार्ट क्वेरी बनाएँ
- at: 204
  label: custom query बनाएँ
- at: 230
  label: फ़ील्ड के API name इस्तेमाल करें
- at: 287
  label: JSON में दोनों क्वेरी देखें
- at: 331
  label: सेलेक्शन required रखें
questions:
- q: dynamic grouping की वैल्यू API name ही क्यों होनी चाहिए?
  a: वैल्यू क्वेरी में फ़ील्ड की जगह लेती है, और क्वेरी सिर्फ़ API name जानती है। लेबल सिर्फ़ उस toggle के लिए है जो यूज़र देखते हैं।
- q: ग्रुपिंग वाला toggle single selection (required) क्यों होना चाहिए?
  a: बाइंडिंग इस्तेमाल करने वाले चार्ट को हर समय ग्रुपिंग चाहिए। अगर यूज़र toggle खाली कर सके, तो बाइंडिंग कुछ नहीं लौटाएगी और चार्ट फ़ेल होगा।
snippets:
- title: toggle के पीछे की custom query
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: custom query को दूसरी क्वेरी से बाइंड करें
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
लक्ष्य है एक चार्ट और एक toggle। "Type" चुनें तो बार account type दिखाएँ। "Industry" चुनें तो वही चार्ट industry दिखाए।

1. ऐसे डेटासेट पर क्वेरी बनाएँ जिसमें दोनों फ़ील्ड हों। उसे account type से ग्रुप करें और साफ़ नाम दें, क्योंकि बाइंडिंग उसकी ID इस्तेमाल करेगी।
2. विकल्पों के लिए custom query बनाएँ। display वह है जो यूज़र पढ़ते हैं। value फ़ील्ड का API name है, जैसे `AccountId.Type`।
3. डैशबोर्ड पर toggle रखें और उसे custom query से जोड़ें।
4. उस क्वेरी का selection type single selection, required रखें।
5. JSON छूने से पहले डैशबोर्ड सेव करें।

वैल्यू API name से बिल्कुल मिलनी चाहिए, बड़े-छोटे अक्षर समेत। यहाँ की छोटी स्पेलिंग गलती बाद में टूटी बाइंडिंग जैसी लगती है।

हर क्वेरी की ID नोट करें। डिज़ाइनर अक्सर आपके लिखे नाम में नंबर जोड़ देता है, जैसे `_1`।
