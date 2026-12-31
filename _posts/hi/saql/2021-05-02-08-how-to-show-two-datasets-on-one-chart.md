---
title: SAQL cogroup से एक चार्ट पर दो डेटासेट
description: opportunity का amount और case की संख्या एक चार्ट पर रखें। दोनों डेटासेट load करें और cogroup से साल और महीने पर मिलाएँ।
lang: hi
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: दो डेटासेट, एक चार्ट
icon: blend
permalink: "/hi/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: एक क्वेरी को दो डेटासेट क्यों चाहिए
- at: 1480
  label: cogroup क्या करता है
- at: 1537
  label: दोनों डेटासेट डैशबोर्ड पर
- at: 1578
  label: close month के हिसाब से opportunity
- at: 1628
  label: closed month के हिसाब से case
- at: 1669
  label: टेक्स्ट को नई क्वेरी से बदलें
questions:
- q: SAQL में cogroup क्या करता है?
  a: वह दो या ज़्यादा stream को साझा फ़ील्ड से ग्रुप करता है और फिर ग्रुप मिलाता है। एक नतीजे में सबके मेज़र इस्तेमाल कर सकते हैं।
- q: cogroup database join से कैसे अलग है?
  a: join रो को रो से मिलाता है। cogroup पहले हर stream को ग्रुप करता है और फिर ग्रुप मिलाता है, इसलिए आप सिर्फ़ ग्रुप किए फ़ील्ड और aggregate project कर सकते हैं।
- q: क्या cogroup के फ़ील्ड का नाम एक होना चाहिए?
  a: नहीं। डेटा टाइप और फ़ील्ड की संख्या एक होनी चाहिए, पर नाम अलग हो सकते हैं।
snippets:
- title: महीने के हिसाब से amount और case
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'SAQL guide: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
एक डैशबोर्ड के दो चार्ट बिना कोड के दो डेटासेट इस्तेमाल कर सकते हैं। दोनों के मेज़र वाले एक चार्ट को SAQL चाहिए।

उदाहरण हर महीने के opportunity amount का जोड़ और case की संख्या दिखाता है।

1. opportunity पर क्वेरी बनाएँ, close date के साल और महीने से ग्रुप।
2. case पर क्वेरी बनाएँ, उसी तरह ग्रुप। क्वेरी उन्हें साथ इस्तेमाल करे, इससे पहले दोनों डेटासेट डैशबोर्ड पर होने चाहिए।
3. एक क्वेरी का SAQL खोलें और टेक्स्ट को जुड़े वर्ज़न से बदलें।
4. उसे चलाएँ और combo चार्ट चुनें।

`cogroup` पहले हर डेटासेट को ग्रुप करता है और फिर ग्रुप मिलाता है। आप ग्रुप किए फ़ील्ड और कोई भी sum या count दिखा सकते हैं। जो फ़ील्ड ग्रुपिंग में नहीं, वह फिर उपलब्ध नहीं।

नाम जाँचें। opportunity पर तारीख़ `CloseDate` है, और case पर `ClosedDate`। एक अक्षर तय करता है कि क्वेरी चलेगी या नहीं। `load` में डेटासेट का नाम API name है, लेबल नहीं।
