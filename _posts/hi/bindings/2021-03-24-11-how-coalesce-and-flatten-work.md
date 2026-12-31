---
title: बाइंडिंग में coalesce और flatten
description: कुछ न चुना हो तो coalesce से क्वेरी रिज़ल्ट पर लौटें, और row की लिस्ट की लिस्ट को flatten से फ़िल्टर के लिए सीधी लिस्ट बनाएँ।
lang: hi
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce और flatten
icon: combine
permalink: "/hi/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: fallback के रूप में result वाला coalesce
- at: 1077
  label: खाली हिस्सा कैसे बदलता है
- at: 1096
  label: flatten और row साथ
- at: 1133
  label: column से वही नतीजा
questions:
- q: क्या coalesce किसी क्वेरी के रिज़ल्ट को default बना सकता है?
  a: हाँ। पहले selection और दूसरे पर .result की वैल्यू रखें। तब किसी क्लिक से पहले डैशबोर्ड एक ठीक रिकॉर्ड दिखाता है।
- q: सीधी लिस्ट पर flatten लगाएँ तो क्या होता है?
  a: एरर आती है। यह फ़ंक्शन सिर्फ़ लिस्ट की लिस्ट लेता है।
snippets:
- title: selection, वरना रिज़ल्ट की पहली रो
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: ब्रैकेट का एक लेवल हटाएँ
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: Data manipulation functions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
दो helper फ़ंक्शन क्वेरी तक पहुँचने से पहले वैल्यू को ठीक करते हैं।

**coalesce** पहली ऐसी वैल्यू लौटाता है जो खाली न हो। उसकी दूसरी वैल्यू का तय टेक्स्ट होना ज़रूरी नहीं। उदाहरण में वह उसी क्वेरी से आती है, पर `.selection` की जगह `.result` से। क्लिक से पहले चार्ट टेबल की तीसरी रो दिखाता है। क्लिक के बाद वह यूज़र की चुनी रो दिखाता है। यही आइडिया पेज खुलने पर सबसे बड़ा अकाउंट दिखाने के लिए भी लगा सकते हैं।

**flatten** ब्रैकेट का एक लेवल हटाता है। `row` लिस्ट की लिस्ट लौटाता है, जिसे फ़िल्टर नहीं लेता। `flatten` के बाद वह सीधी लिस्ट है और फ़िल्टर चलता है।

एक फ़ील्ड के लिए `column` वह सीधी लिस्ट सीधे देता है और पढ़ने में आसान है। `flatten` उस केस के लिए रखें जहाँ आपको सच में कई रो और कॉलम की वैल्यू एक लिस्ट में चाहिए।

क्रम मायने रखता है: डेटा चुनें, ठीक करें, फिर `asObject` या `asString` से फ़ॉर्मेट करें।
