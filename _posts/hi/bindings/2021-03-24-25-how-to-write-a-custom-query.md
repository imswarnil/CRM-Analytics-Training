---
title: Toggle के लिए custom query कैसे बनाएँ
description: ऐसी custom query बनाएँ जिसके विकल्पों में फ़ील्ड, मेज़र और सॉर्ट नाम हो। एडिटर उन्हें डेटासेट से पढ़ता है, इसलिए API name टाइप नहीं करने पड़ते।
lang: hi
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: custom query के कॉलम
icon: list-checks
permalink: "/hi/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: toggle और चार्ट जोड़ें
- at: 319
  label: कंट्रोल होने वाला चार्ट बनाएँ
- at: 370
  label: custom query बनाएँ
- at: 441
  label: ग्रुपिंग के लिए कॉलम
- at: 495
  label: मेज़र के लिए कॉलम
- at: 535
  label: सॉर्ट के लिए कॉलम
- at: 608
  label: सेलेक्शन required रखें
questions:
- q: CRM Analytics में custom query क्या है?
  a: ऐसी क्वेरी जिसकी रो आप खुद तय करते हैं, डेटासेट से नहीं आतीं। आम तौर पर वह toggle या लिस्ट को भरती है, और उसकी वैल्यू बाइंडिंग से दूसरी क्वेरी तक जाती हैं। पहले इसे static step कहते थे।
- q: custom query को सॉर्ट के लिए कॉलम क्यों चाहिए?
  a: सॉर्ट मेज़र का नाम इस्तेमाल करता है, जैसे sum_Amount। मेज़र बदलने पर पुराना नाम क्वेरी में नहीं रहता और सॉर्ट भी बदलना पड़ता है।
snippets:
- title: हर विकल्प में क्या होना चाहिए
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
advanced एडिटर बहुत टाइपिंग बचाता है। इस उदाहरण में दो विकल्प हैं, "Opportunity view" और "Account view", और हर एक चार्ट की ग्रुपिंग, मेज़र और सॉर्ट बदलता है।

1. एक toggle और एक चार्ट जोड़ें। पहले चार्ट बनाएँ: opportunity name के हिसाब से amount का जोड़, बड़े से छोटे क्रम में।
2. toggle पर क्लिक करें और डेटासेट लिस्ट पर वापस जाएँ। नीचे **Create Custom Query** चुनें।
3. display कॉलम में दोनों लेबल लिखें।
4. dimension टाइप का कॉलम जोड़ें, उसे `group_by` कहें और डेटासेट से फ़ील्ड चुनें।
5. measure टाइप का कॉलम जोड़ें: पहले विकल्प के लिए amount का जोड़, दूसरे के लिए रो की गिनती।
6. `sum_Amount` और `count` वाला टेक्स्ट कॉलम `sort_by` जोड़ें।
7. क्वेरी को single selection, required रखें।

स्टेप 4 और 5 बड़ा फ़ायदा हैं। एडिटर API name डेटासेट से लेता है, इसलिए उनकी स्पेलिंग गलत नहीं हो सकती। सॉर्ट कॉलम सादा टेक्स्ट है, इसलिए उसे खुद जाँचें।
