---
title: CRM Analytics बाइंडिंग में asString बनाम asObject
description: जानें कि बाइंडिंग के आख़िर में asString और asObject क्या करते हैं, cell, column और row को कौन सा आकार चाहिए, और जिस JSON को बदल रहे हैं उसे कैसे जाँचें।
lang: hi
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString या asObject
icon: table-properties
permalink: "/hi/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: बाइंडिंग का आख़िरी हिस्सा
- at: 1317
  label: दोनों क्या लौटाते हैं
- at: 1379
  label: row लिस्ट की लिस्ट है
- at: 1403
  label: जो बदल रहे हैं उसका आकार मिलाएँ
- at: 1452
  label: रंग एक string है
questions:
- q: asObject कब और asString कब इस्तेमाल करते हैं?
  a: जहाँ क्वेरी को लिस्ट या ऑब्जेक्ट चाहिए, जैसे compact form में फ़िल्टर वैल्यू या मेज़र, वहाँ asObject लगाएँ। जहाँ टेक्स्ट चाहिए, जैसे रंग या लेबल, वहाँ asString।
- q: क्या बाइंडिंग के आख़िर में serialization फ़ंक्शन चाहिए?
  a: हाँ। selection फ़ंक्शन डेटा चुनता है, और आख़िरी फ़ंक्शन उसे वह रूप देता है जो क्वेरी या विजेट property चाहती है।
---
बाइंडिंग का आख़िरी हिस्सा डेटा का रूप तय करता है।

- `asString()` डेटा को double quotes वाला टेक्स्ट बनाता है। जहाँ फ़ाइल में टेक्स्ट हो, जैसे रंग, वहाँ इसे लगाएँ।
- `asObject()` डेटा को बिना बदले आगे भेजता है। जहाँ फ़ाइल में लिस्ट हो, जैसे groups या filter values, वहाँ इसे लगाएँ।

compact form क्वेरी में सबसे ज़्यादा यही दो काम आते हैं। SAQL क्वेरी के अपने फ़ंक्शन हैं, जैसे `asRange`, `asProjection` और `asGrouping`।

आकार selection फ़ंक्शन पर भी निर्भर करता है:

- `cell` एक वैल्यू देता है।
- `column` एक लिस्ट देता है।
- `row` ऐसी लिस्ट देता है जिसमें लिस्ट होती हैं।

JSON का कोई हिस्सा बदलने से पहले देखें कि वहाँ अभी क्या है और square brackets गिनें। compact form के मेज़र में लिस्ट के अंदर लिस्ट होती है। बैकग्राउंड का रंग सिर्फ़ टेक्स्ट है। अगर आपकी बाइंडिंग कोई अलग आकार लौटाए, तो विजेट एरर दिखा सकता है।
