---
title: Join के बाद डेटासेट के टोटल गलत क्यों?
nav: Join के बाद गलत टोटल
description: जुड़ी रो amount दोहराती हैं, इसलिए सादा जोड़ उन्हें दोगुना कर देता है। लेंस में गलती देखें और सही टोटल वापस पाना सीखें।
lang: hi
section: datasets
number: 17
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: "/hi/datasets/why-totals-are-wrong-after-a-join/"
video: y75FIZalPHU
start: 1630.2
end: 1951.4
moments:
- at: 1630
  label: लुकअप के पक्ष में बात
- at: 1717
  label: Frank साफ़ डेटासेट explore करता है
- at: 1756
  label: वही सवाल, गलत नंबर
- at: 1793
  label: दोनों डेटासेट साथ-साथ
- at: 1866
  label: opportunity से ग्रुप करें, average लें
- at: 1905
  label: इसकी जगह कंपेयर टेबल
questions:
- q: डैशबोर्ड का revenue Salesforce से ज़्यादा है। संभावित वजह क्या है?
  a: join के बाद दोहराई रो। रो की गिनती को unique opportunity ID की गिनती से मिलाएँ, फिर रेसिपी में ग्रेन ठीक करें या क्वेरी में duplicate हटाएँ।
- q: जब रो दोहराएँ तो amount सही कैसे जोड़ेंगे?
  a: पहले डेटा को हर opportunity की एक रो पर लाएँ, amount का average या maximum लेकर, फिर उन वैल्यू को जोड़ें। और बेहतर, हर opportunity की एक रो वाला डेटासेट इस्तेमाल करें।
snippets:
- title: हर opportunity का amount एक बार गिनें
  lang: saql
  code: |
    q = load "Opps_With_Cases";
    q = group q by ('AccountId', 'OppId');
    q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
    q = group q by 'AccountId';
    q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
Frank को सोचें, एक सेल्स यूज़र जो खुद डेटा explore करता है। हर opportunity की एक रो वाले डेटासेट पर वह account से ग्रुप करता है, amount जोड़ता है और account 1 के लिए 1,500 पढ़ता है। यह सही है: 500 और 1,000।

उसे opportunity को cases से जोड़ने वाला डेटासेट दें और वही क्लिक 3,000 दिखाते हैं। हर opportunity दो बार रखी है क्योंकि account के दो case हैं। कोई चेतावनी नहीं आती, और Frank के पास नंबर पर शक करने की वजह नहीं।

लेंस में इसे सुधारने के लिए उसे account और opportunity से ग्रुप करना होगा और जोड़ की जगह average amount लेना होगा। तब हर opportunity सही है, पर उसे अब भी उन्हें जोड़ना है। कंपेयर टेबल या SAQL काम पूरा कर सकते हैं। ज़्यादातर यूज़र वहाँ तक नहीं पहुँचेंगे।

इसीलिए base डेटासेट में लुकअप इस्तेमाल होना चाहिए। तब आसान सवालों के आसान, सही जवाब मिलते हैं।

नए डेटासेट को वैसे टेस्ट करें जैसे Frank करेगा: एक जोड़, एक ग्रुप, Salesforce रिपोर्ट से तुलना। अगर अलग हों, तो दोहराई रो ढूँढें।
