---
title: 'बाइंडिंग debug करें: गायब ब्रैकेट और दूसरी गलतियाँ'
description: 'नई result बाइंडिंग एरर दिखाती है। बाइंडिंग जाँचने का शांत तरीका अपनाएँ: क्वेरी ID, फ़ील्ड के नाम, escape किए कोट्स और हर ब्रैकेट।'
lang: hi
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: गलती ढूँढें
icon: search
permalink: "/hi/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: पहला टेस्ट फ़ेल होता है
- at: 511
  label: नाम जाँचें
- at: 568
  label: गायब ब्रैकेट ढूँढें
- at: 601
  label: फ़िल्टर चलता है
- at: 629
  label: हर चार्ट में जोड़ें
- at: 655
  label: रो काउंट और स्पीड पर नज़र रखें
questions:
- q: बाइंडिंग एरर दिखाती है। आप किस क्रम में जाँचेंगे?
  a: पहले क्वेरी ID, फिर फ़ील्ड के नाम, फिर कोट्स और ब्रैकेट, और आख़िर में कि आकार property में बैठता है या नहीं। चलती हुई बाइंडिंग से तुलना सबसे तेज़ टेस्ट है।
- q: आपने एक चार्ट में result बाइंडिंग जोड़ी। बाकी प्रतिक्रिया क्यों नहीं देते?
  a: बाइंडिंग एक क्वेरी के अंदर का फ़िल्टर है। क्लिक मानने वाली हर क्वेरी को अपनी कॉपी चाहिए।
snippets:
- title: गलती और उसका सुधार
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: Interaction errors
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
बाइंडिंग हाथ से लिखी जाती है और विजेट एरर दिखाता है। यह सबके साथ होता है। बेतरतीब चीज़ें बदलने की जगह तय क्रम में जाँचें:

1. **क्वेरी ID।** फ़ाइल में सर्च करें। अगर सिर्फ़ आपकी बाइंडिंग ही मिलती है, तो ID गलत है।
2. **फ़ील्ड के नाम।** उन्हें सोर्स क्वेरी से मिलाएँ, बड़े अक्षर और डॉट समेत।
3. **कोट्स।** JSON के अंदर हर एक को backslash चाहिए।
4. **ब्रैकेट।** `column` फ़ंक्शन के आख़िर में `.asObject()` से पहले एक square bracket और एक round bracket चाहिए। यहाँ इनमें से एक गायब था।

ठीक करने के बाद "Accessories" पर क्लिक सिर्फ़ वे industry दिखाता है जिनमें accessories वाली डील हैं।

यह सिर्फ़ एक चार्ट के लिए चलता है। क्लिक मानने वाली हर opportunity क्वेरी में फ़िल्टर कॉपी करें।

बहुत ज़्यादा न जोड़ें। हर क्लिक पहले छिपी क्वेरी और उसके बाद चार्ट चलाता है, और यूज़र को वह इंतज़ार महसूस होता है। एक छिपी क्वेरी कई चार्ट के काम आ सकती है।
