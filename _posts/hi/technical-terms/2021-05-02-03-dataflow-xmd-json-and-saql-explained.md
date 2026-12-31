---
title: डेटाफ़्लो, XMD, डैशबोर्ड JSON और SAQL क्या हैं
nav: चार शब्द जो जानें
description: 'चार तकनीकी शब्द आसान भाषा में: डेटाफ़्लो और रेसिपी डेटा तैयार करते हैं, XMD फ़ील्ड का रूप तय करता है, JSON डैशबोर्ड बताता है, SAQL क्वेरी है।'
lang: hi
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/hi/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: हर चार्ट निर्देशों का एक सेट है
- at: 251
  label: डेटाफ़्लो और रेसिपी
- at: 266
  label: 'XMD: लेबल, फ़ॉर्मेट और रंग'
- at: 292
  label: डैशबोर्ड JSON
- at: 306
  label: SAQL
questions:
- q: CRM Analytics में XMD क्या है?
  a: 'Extended metadata: डेटासेट से जुड़ी एक JSON फ़ाइल, जिसमें फ़ील्ड लेबल, नंबर फ़ॉर्मेट, रंग और एक्शन रहते हैं। यह डेटा के दिखने का तरीका बदलती है, डेटा नहीं।'
- q: SAQL क्या है, और क्या इसे जानना ज़रूरी है?
  a: यह लेंस और डैशबोर्ड के पीछे की क्वेरी भाषा है। बिल्डर इसे आपके लिए लिखता है, इसलिए इसकी ज़रूरत सिर्फ़ उन क्वेरी के लिए है जो बिल्डर नहीं बना सकता।
snippets:
- title: 'एक छोटी SAQL क्वेरी: stage के हिसाब से amount'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: डैशबोर्ड JSON का परिचय'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: XMD फ़ाइल की संरचना'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
चार्ट कुछ निर्देशों का नतीजा है: कौन सा डेटा, कौन सा फ़िल्टर, कौन सा ग्रुप, कौन सा मेज़र, कौन सा चार्ट टाइप, कौन से रंग। तकनीकी शब्द उन जगहों के नाम हैं जहाँ ये निर्देश रहते हैं।

- **डेटाफ़्लो और रेसिपी** डेटा को सोर्स से डेटासेट तक ले जाते हैं और रास्ते में उसे बदलते हैं।
- **XMD** (extended metadata) डेटासेट का होता है। इसमें लेबल, नंबर फ़ॉर्मेट, रंग और एक्शन रहते हैं। इसे पेंट समझें: वह रूप बदलता है, वैल्यू कभी नहीं।
- **डैशबोर्ड JSON** टेक्स्ट में लिखा डैशबोर्ड है। उसमें हर क्वेरी और हर विजेट की लिस्ट है, और यह कि वे एक-दूसरे पर कैसे असर करते हैं।
- **SAQL** क्वेरी भाषा है। क्लिक से चार्ट बनाएँ और CRM Analytics आपके लिए SAQL लिखता है। आप खुद तभी लिखते हैं जब क्लिक काफ़ी न हों।

पहले दो डेटा लेयर में रहते हैं, आख़िरी दो डैशबोर्ड पर।

शुरुआत में इतना जानना काफ़ी है कि साथी किसकी बात कर रहा है।
