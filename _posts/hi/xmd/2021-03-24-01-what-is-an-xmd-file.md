---
title: XMD फ़ाइल क्या है?
nav: XMD क्या रखता है
description: XMD फ़ाइल एक डेटासेट के लेबल, रंग, नंबर फ़ॉर्मेट और default columns रखती है। देखें कि लेंस का Fields पैनल इसे आपके लिए कैसे बदलता है।
lang: hi
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/hi/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: हर डेटासेट का एक XMD
- at: 16
  label: Fields पैनल से एडिट करें
- at: 28
  label: कौन सी परमिशन चाहिए
- at: 42
  label: लेबल, रंग और फ़ॉर्मेट
questions:
- q: क्या डेटासेट का XMD बदलने के लिए JSON लिखना पड़ता है?
  a: शायद ही कभी। ज़्यादातर काम लेंस का Fields पैनल कर देता है। बाकी के लिए, जैसे फ़ील्ड लिस्ट से कोई फ़ील्ड छिपाने के लिए, फ़ाइल एडिट करते हैं।
- q: आप सिर्फ़ एक नए लेबल वाली XMD फ़ाइल अपलोड करते हैं। बाकी सेटिंग का क्या होता है?
  a: वे खो जाती हैं। अपलोड डेटासेट के सारे बदलाव बदल देता है, इसलिए मौजूदा फ़ाइल डाउनलोड करें, बदलें और पूरी फ़ाइल अपलोड करें।
- q: क्या XMD में फ़ील्ड छिपाना उसे सुरक्षित करने का तरीका है?
  a: नहीं। वह सिर्फ़ फ़ील्ड लिस्ट से गायब होता है। लोग उसे अब भी SAQL, डैशबोर्ड JSON या API से इस्तेमाल कर सकते हैं।
snippets:
- title: एक मेज़र का लेबल और currency फ़ॉर्मेट
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: 'Salesforce Developers: डेटासेट का XMD कॉन्फ़िगर करें'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: 'Salesforce Developers: फ़ील्ड और वैल्यू फ़ॉर्मेट करें'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD का मतलब है extended metadata। हर डेटासेट की अपनी XMD फ़ाइल होती है, एक JSON फ़ाइल जो बताती है कि उसके फ़ील्ड कैसे दिखें। डेटा खुद नहीं बदलता।

इसमें रहता है:

- फ़ील्ड और वैल्यू के लेबल
- वैल्यू के रंग, जैसे Closed Won के लिए हरा
- नंबर फ़ॉर्मेट, उन मेज़र के भी जिन्हें आप क्वेरी में कैलकुलेट करते हैं
- वैल्यू टेबल के default columns

इसके लिए फ़ाइल खोलने की ज़रूरत नहीं। डेटासेट को लेंस में एक्सप्लोर करें, **Fields** खोलें और बदलाव करें। CRM Analytics उसे XMD में लिख देता है। डैशबोर्ड के अंदर का क्वेरी एडिटर यह सुविधा नहीं देता, इसलिए लेंस में जाएँ।

बाकी सब के लिए डेटासेट का edit पेज खोलें, XMD डाउनलोड करें, टेक्स्ट एडिटर में बदलें और अपलोड करें। आपको डेटाफ़्लो एडिट करने या बाहरी डेटा अपलोड करने की परमिशन चाहिए।

अपलोड पूरी फ़ाइल बदल देता है। अगर आपका वर्ज़न valid नहीं है, तो फ़ॉर्मेटिंग default पर लौट जाती है। आख़िरी सही वर्ज़न की कॉपी रखें।
