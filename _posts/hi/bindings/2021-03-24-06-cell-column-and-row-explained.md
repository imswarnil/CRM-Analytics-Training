---
title: बाइंडिंग में cell, column और row
description: तीन चुनी रो वाली टेबल से देखें कि CRM Analytics बाइंडिंग में cell, column और row क्या लौटाते हैं, और हर एक कौन सी रो और फ़ील्ड लेता है।
lang: hi
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column और row
icon: table-properties
permalink: "/hi/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: तीन चुनी रो वाली टेबल
- at: 1538
  label: cell क्या लौटाता है
- at: 1570
  label: column क्या लौटाता है
- at: 1597
  label: row क्या लौटाता है
- at: 1648
  label: asObject के साथ cell
questions:
- q: row(Table_1.selection, [], []) क्या लौटाता है?
  a: सारी चुनी रो उनके सारे कॉलम के साथ, लिस्ट की लिस्ट के रूप में। indices की खाली लिस्ट का मतलब है हर रो।
- q: cell(Table_1.selection, 0, "AccountId") में 0 का क्या मतलब है?
  a: पहली चुनी हुई रो। गिनती ज़ीरो से शुरू होती है, इसलिए 2 तीसरी चुनी हुई रो है।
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
selection फ़ंक्शन तय करता है कि आप क्वेरी से क्या लेते हैं। एक टेबल सोचिए जिसमें तीन रो चुनी हैं।

- `cell` एक वैल्यू लौटाता है। आप रो नंबर और फ़ील्ड देते हैं। रो नंबर 0 से शुरू होते हैं।
- `column` सारी चुनी रो से एक फ़ील्ड की वैल्यू को लिस्ट के रूप में लौटाता है।
- `row` पूरी रो लौटाता है। आप रो नंबर और फ़ील्ड बता सकते हैं। खाली लिस्ट का मतलब है सब।

`row` ऐसी लिस्ट लौटाता है जिसमें लिस्ट होती हैं, चाहे आप एक ही फ़ील्ड लें। JSON की कुछ जगहें यह आकार स्वीकार नहीं करतीं, और विजेट एरर दिखाता है।

आख़िर में आप रूप के लिए एक फ़ंक्शन जोड़ते हैं, जैसे cell के लिए `asString()` या लिस्ट के लिए `asObject()`। पुराने जवाबों में आपको `cell` के साथ `asObject()` दिख सकता है। यहाँ वह `cell` के साथ `asString()` जैसा ही नतीजा देता है।

सीखने का अच्छा तरीका है टेबल में कुछ रो चुनना और तीनों फ़ंक्शन का आउटपुट मिलाकर देखना।
