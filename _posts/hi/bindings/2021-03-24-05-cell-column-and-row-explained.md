---
title: बाइंडिंग में cell, column और row
description: देखें कि CRM Analytics बाइंडिंग में cell, column और row क्या लौटाते हैं, asString या asObject कब लगाएँ, और लिस्ट के अंदर लिस्ट फ़िल्टर क्यों तोड़ती है।
lang: hi
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column और row
icon: table-properties
permalink: "/hi/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString और asObject
- at: 1375
  label: row लिस्ट की लिस्ट है
- at: 1406
  label: जो बदल रहे हैं उसका आकार मिलाएँ
- at: 1489
  label: तीन चुनी रो वाली टेबल
- at: 1528
  label: cell क्या लौटाता है
- at: 1567
  label: column और row क्या लौटाते हैं
questions:
- q: asObject कब और asString कब इस्तेमाल करते हैं?
  a: जहाँ क्वेरी को लिस्ट या ऑब्जेक्ट चाहिए, जैसे compact form में फ़िल्टर वैल्यू या मेज़र, वहाँ asObject लगाएँ। जहाँ टेक्स्ट चाहिए, जैसे रंग या लेबल, वहाँ asString।
- q: row(Table_1.selection, [], []) क्या लौटाता है?
  a: सारी चुनी रो उनके सारे कॉलम के साथ, लिस्ट की लिस्ट के रूप में। indices की खाली लिस्ट का मतलब है हर रो।
- q: क्या बाइंडिंग के आख़िर में serialization फ़ंक्शन चाहिए?
  a: हाँ। selection फ़ंक्शन डेटा चुनता है, और आख़िरी फ़ंक्शन उसे वह रूप देता है जो क्वेरी या विजेट property चाहती है।
snippets:
- title: Table_1 में तीन रो चुनी हैं
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Data selection functions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
दो चुनाव तय करते हैं कि बाइंडिंग चलेगी या नहीं: आप क्या लेते हैं, और उसका रूप क्या है।

**आप क्या लेते हैं**

- `cell` एक वैल्यू लौटाता है।
- `column` एक फ़ील्ड की वैल्यू को लिस्ट के रूप में लौटाता है।
- कई रो के साथ `row` ऐसी लिस्ट लौटाता है जिसमें लिस्ट होती हैं।

**उसका रूप क्या है**

- `asString()` डेटा को टेक्स्ट बनाता है। जहाँ फ़ाइल में टेक्स्ट हो, जैसे रंग, वहाँ इसे लगाएँ।
- `asObject()` डेटा को बिना बदले आगे भेजता है। जहाँ फ़ाइल में लिस्ट हो, जैसे groups या filter values, वहाँ इसे लगाएँ।

SAQL क्वेरी के अपने फ़ंक्शन हैं, जैसे `asEquality`, `asGrouping`, `asRange` और `asProjection`।

JSON का कोई हिस्सा बदलने से पहले देखें कि वहाँ अभी क्या है और square brackets गिनें। filter value में एक जोड़ा होता है। अगर आपकी बाइंडिंग दो लौटाए, तो विजेट एरर दिखाता है।

सीखने का अच्छा तरीका है टेबल में कुछ रो चुनना और तीनों फ़ंक्शन का आउटपुट मिलाकर देखना।
