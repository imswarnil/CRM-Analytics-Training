---
title: Reference line की वैल्यू और लेबल को बाइंड करें
description: reference line की वैल्यू के लिए result बाइंडिंग और लेबल के लिए default टेक्स्ट वाली selection बाइंडिंग लगाएँ, फिर दोनों जोड़ें और नंबर round करें।
lang: hi
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: वैल्यू और लेबल बाइंड करें
icon: ruler
permalink: "/hi/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: JSON में reference line ढूँढें
- at: 1403
  label: उदाहरण वाला syntax लें
- at: 1489
  label: वैल्यू बाइंड करें
- at: 1562
  label: ID और फ़ील्ड का नाम जाँचें
- at: 1611
  label: चुनी industry से लेबल
- at: 1675
  label: कुछ न चुनने पर टेक्स्ट
- at: 1727
  label: एक लेबल में दो बाइंडिंग
- at: 1802
  label: नंबर को round करें
questions:
- q: क्या एक टेक्स्ट property में दो बाइंडिंग हो सकती हैं?
  a: हाँ। साधारण टेक्स्ट लिखें और हर बाइंडिंग को अपने दो curly brackets में रखें। अंतिम टेक्स्ट उन्हें जोड़ देता है।
- q: बाइंडिंग से टेक्स्ट में दिखने वाले नंबर को कहाँ round करते हैं?
  a: सोर्स क्वेरी में, जैसे SAQL में round से। बाइंडिंग वैल्यू को जस का तस भेजती है।
snippets:
- title: डैशबोर्ड के साथ चलने वाली reference line
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: छिपी क्वेरी में round करें
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: reference line और लेबल सेट करें
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
लाइन की एक वैल्यू और एक लेबल है, और दोनों बाइंड हो सकते हैं।

**लाइन ढूँढें।** JSON में अपनी reference line का टेक्स्ट सर्च करें। अगर आपने लाइन चार्ट विजेट में जोड़ी थी, तो वह एक बार, विजेट के नीचे मिलती है। अगर क्वेरी बनाते समय जोड़ी थी, तो वह क्वेरी में भी मिलती है। विजेट वाली वही है जो यूज़र देखते हैं।

**वैल्यू।** छिपी क्वेरी से `.result` के साथ `avg_Amount` लें। अब कोई state चुनता है तो लाइन खिसकती है।

**लेबल।** जिस चार्ट पर लोग क्लिक करते हैं उससे `.selection` के साथ industry लें। कुछ न चुना हो, तो `coalesce` "All industries" लिखता है।

**दोनों साथ।** लेबल सादा टेक्स्ट है, इसलिए उसमें बीच में शब्द के साथ दो बाइंडिंग आ सकती हैं: industry, "average", और amount।

अगर नंबर में बहुत दशमलव हैं, तो उसे छिपी क्वेरी में round करें। उस क्वेरी को कोई और विजेट इस्तेमाल नहीं करता, इसलिए बदलाव सुरक्षित है।

यहाँ ज़्यादातर एरर दो नामों से होती हैं। क्वेरी ID अक्सर `_1` पर खत्म होती है, जो आपने नहीं लिखा था। और मेज़र `avg_Amount` है, चार्ट में दिखने वाला लेबल नहीं।

बदलाव के बाद लेबल गायब हो, तो शायद चार्ट में उसके लिए जगह नहीं है। गलती ढूँढने से पहले विजेट बड़ा करें।
