---
title: बाइंडिंग syntax कैसे पढ़ें
description: 'CRM Analytics बाइंडिंग को अंदर से बाहर पढ़ें: सोर्स क्वेरी, selection या result, रो, कॉलम, default वैल्यू और आउटपुट फ़ॉर्मेट।'
lang: hi
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: बाइंडिंग पढ़ें
icon: scan-eye
permalink: "/hi/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: वैल्यू और उसका फ़ॉर्मेट ट्रेस करें
- at: 1039
  label: दो curly brackets बाइंडिंग बताते हैं
- at: 1059
  label: cell, column या row
- at: 1128
  label: selection या result
- at: 1194
  label: खाली सेलेक्शन के लिए default
- at: 1218
  label: या सेलेक्शन को required करें
questions:
- q: selection बाइंडिंग और result बाइंडिंग में क्या फ़र्क है?
  a: selection बाइंडिंग वह इस्तेमाल करती है जिस पर यूज़र ने क्वेरी में क्लिक किया। result बाइंडिंग क्वेरी की लौटाई रो इस्तेमाल करती है, इसलिए उसे क्लिक नहीं चाहिए।
- q: cell(Stage_1.selection, 0, "StageName") में 0 का क्या मतलब है?
  a: यह रो का index है, और गिनती ज़ीरो से शुरू होती है। यह पहली चुनी हुई रो लेता है।
- q: कुछ न चुना हो तो बाइंडिंग को फ़ेल होने से कैसे रोकेंगे?
  a: coalesce से उसे default दें, या सोर्स क्वेरी को single selection (required) रखें ताकि हमेशा कोई वैल्यू हो।
snippets:
- title: एक वैल्यू, default के साथ
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: वही जगह, selection या result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Interaction syntax
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
बाइंडिंग दो curly brackets के जोड़े के बीच रहती है। जब तक आप इसे अंदर से बाहर न पढ़ें, यह मुश्किल लगती है।

1. **कौन सी क्वेरी?** पहला नाम सोर्स क्वेरी की ID है, उसका लेबल नहीं।
2. **selection या result?** `.selection` के साथ वह क्लिक का इंतज़ार करती है। `.result` के साथ वह लेती है जो क्वेरी लौटाती है, चाहे वह क्वेरी किसी विजेट पर न हो।
3. **कितना?** `cell` एक वैल्यू देता है, `column` किसी फ़ील्ड की वैल्यू, `row` पूरी रो।
4. **कौन सा?** नंबर रो है, ज़ीरो से गिना हुआ। फिर फ़ील्ड का नाम आता है।
5. **अगर खाली हो?** `coalesce` उसकी जगह इस्तेमाल होने वाली वैल्यू देता है।
6. **किस रूप में?** आख़िरी हिस्सा, जैसे `asString()`, आउटपुट को उस जगह के हिसाब से ढालता है जहाँ वह जाएगा।

ज़्यादातर गलतियाँ पॉइंट 1 और 6 में होती हैं: ID की जगह लेबल, या गलत रूप।

बिना अतिरिक्त कोड के खाली वैल्यू से बचने के लिए सोर्स क्वेरी को required single selection रखें।
