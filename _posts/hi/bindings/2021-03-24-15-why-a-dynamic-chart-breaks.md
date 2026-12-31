---
title: 'columnMap: dynamic चार्ट क्यों टूटता है'
description: चार्ट अपने फ़ील्ड columnMap में याद रखता है। ग्रुपिंग बाइंड करने से पहले विजेट और क्वेरी में उसे साफ़ करें, वरना चार्ट पुराने फ़ील्ड ढूँढता है।
lang: hi
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: column map साफ़ करें
icon: table-2
permalink: "/hi/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: किस क्वेरी में बदलाव चाहिए
- at: 422
  label: क्वेरी में column map
- at: 460
  label: क्वेरी इस्तेमाल करने वाला विजेट ढूँढें
- at: 496
  label: विजेट में column map
- at: 508
  label: यह दो जगह क्यों है
questions:
- q: डैशबोर्ड JSON में columnMap क्या है?
  a: वह चार्ट को बताता है कि कौन सा फ़ील्ड किस हिस्से में जाए, जैसे बार, एक्सिस या trellis। चार्ट बनाते समय डिज़ाइनर इसे आपके लिए लिखता है।
- q: क्या columnMap में बाइंडिंग रख सकते हैं?
  a: नहीं, वहाँ बाइंडिंग सपोर्ट नहीं है। map हटा दें, ताकि चार्ट नई क्वेरी के रिज़ल्ट से अपने कॉलम खुद तय करे।
snippets:
- title: 'वीडियो में: कोई map नहीं'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'Salesforce गाइड में: खाली columns लिस्ट'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Group interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
चार्ट अपने फ़ील्ड का एक छोटा नक्शा रखता है: यह एक्सिस पर, वह बार के रूप में। इसे `columnMap` कहते हैं। अगर बाइंडिंग ग्रुपिंग बदले, तो map अब भी पुराने फ़ील्ड का नाम लेता है, और चार्ट नहीं चलता।

map को बाइंड नहीं कर सकते, इसलिए सिर्फ़ बदलने वाले चार्ट के लिए उसे साफ़ करते हैं:

1. JSON खोलें और steps के नीचे अपनी क्वेरी ढूँढें।
2. उसके `columnMap` तक scroll करें, उसे collapse करें, अंदर का हिस्सा डिलीट करें और `null` लिखें।
3. क्वेरी की ID सर्च करके उसे इस्तेमाल करने वाला विजेट ढूँढें।
4. वहाँ भी यही करें।

असल में विजेट वाली जगह मायने रखती है। क्वेरी में कॉपी इसलिए है कि जब कोई क्वेरी को पेज पर दोबारा खींचे तो डिज़ाइनर उसे इस्तेमाल करता है। दोनों साफ़ करें और समस्या वापस नहीं आएगी।

Salesforce गाइड विजेट के लिए दूसरा तरीका दिखाती है: `columnMap` को खाली `columns` लिस्ट से बदलें। दोनों में चार्ट फ़ील्ड को खुद दोबारा map करता है।
