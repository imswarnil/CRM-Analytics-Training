---
title: एक toggle से ग्रुप और मेज़र साथ कैसे बदलें
description: चार्ट के ग्रुप की बाइंडिंग लिखें, फिर custom query में दूसरी वैल्यू जोड़ें ताकि एक क्लिक मेज़र को भी count से sum में बदल दे।
lang: hi
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: ग्रुप और मेज़र बाइंड करें
icon: chart-column
permalink: "/hi/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: ग्रुप की बाइंडिंग लिखें
- at: 634
  label: ब्रैकेट बंद करें और टेस्ट करें
- at: 672
  label: हर विकल्प में एक से ज़्यादा वैल्यू
- at: 698
  label: वैल्यू के रूप में मेज़र
- at: 754
  label: मेज़र बाइंड करें
questions:
- q: एक toggle ग्रुपिंग और मेज़र को साथ कैसे बदल सकता है?
  a: custom query के हर विकल्प को दो वैल्यू दें, एक में फ़ील्ड और दूसरी में मेज़र। groups को पहली से और measures को दूसरी से बाइंड करें।
- q: compact मेज़र में रो की गिनती कैसे लिखते हैं?
  a: count और star के जोड़े के रूप में। जोड़ (sum) होता है sum और फ़ील्ड के API name का जोड़ा।
snippets:
- title: हर विकल्प में एक फ़ील्ड और एक मेज़र
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: दोनों बाइंडिंग वाली चार्ट क्वेरी
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Measure interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
toggle तैयार है और column map साफ़ हो चुका है। अब उन्हें जोड़ें।

**ग्रुपिंग।** चार्ट क्वेरी में `groups` का अंदर का हिस्सा ऐसी बाइंडिंग से बदलें जो custom query का value कॉलम ले। `asObject` वाला `column` लिस्ट लौटाता है, इसलिए वह square brackets को भी बदल देता है।

**मेज़र।** एक विकल्प में एक से ज़्यादा वैल्यू हो सकती हैं। JSON में हर विकल्प में दूसरी key जोड़ें, जैसे `measure`, और उसमें फ़ंक्शन और फ़ील्ड का जोड़ा रखें। फिर `measures` को उस key से बाइंड करें। अब "Type" रो की गिनती दिखाता है और "Industry" amount का जोड़।

पहली बाइंडिंग के बाद टेस्ट करें, दूसरी लिखने से पहले। दोनों साथ जोड़ें और चार्ट फ़ेल हो, तो पता नहीं चलेगा कि कौन सी गलत है।

JSON के अंदर बाइंडिंग के हर डबल कोट के पहले backslash चाहिए। यही गलती आप सबसे ज़्यादा करेंगे। चलती हुई बाइंडिंग कॉपी करें और नाम बदलें।
