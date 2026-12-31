---
title: SAQL case से टेबल में symbol कैसे जोड़ें
description: वैल्यू टेबल में नंबर के बगल में तीर या emoji लगाने को case expression लगाएँ, और तुलना से पहले खाली वैल्यू सँभालने को coalesce।
lang: hi
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: टेबल में symbol
icon: smile
permalink: "/hi/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: आसानी से scan होने वाली टेबल
- at: 996
  label: coalesce और case
- at: 1020
  label: वैल्यू टेबल पर बनाएँ
- at: 1048
  label: तैयार टेबल
questions:
- q: किस SAQL statement में case लगा सकते हैं?
  a: foreach में। filter, group या order में नहीं। पहले case से फ़ील्ड बनाएँ, फिर अगले statement में वह फ़ील्ड इस्तेमाल करें।
- q: जब कोई शर्त true न हो और else न हो, तो case क्या लौटाता है?
  a: null। else जोड़ें, ताकि हर रो को वैल्यू मिले।
snippets:
- title: symbol वाला size लेबल
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'SAQL guide: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
नंबर की लंबी टेबल scan करना कठिन है। नंबर के बगल का छोटा symbol तुरंत बताता है कि कहाँ देखें।

आपको इमेज नहीं चाहिए। SAQL कोई भी अक्षर टेक्स्ट के रूप में लिख सकता है, तीर और emoji समेत:

1. क्वेरी बनाएँ और ज़रूरी फ़ील्ड वाली वैल्यू टेबल पर बदलें।
2. SAQL mode खोलें।
3. `case` से फ़ील्ड जोड़ें। हर `when` एक शर्त जाँचता है और `then` symbol देता है।
4. `else` और `end` से खत्म करें।
5. क्वेरी चलाएँ।

खाली नंबर पर ध्यान दें। null की तुलना नहीं हो सकती, इसलिए रो `else` में गिरती है। खाली amount को ज़ीरो गिनना हो, तो पहले उसे `coalesce` में लपेटें।

symbol के साथ एक शब्द जोड़ें, जैसे "High" या "Low"। सिर्फ़ रंग उन लोगों की मदद नहीं करता जो लाल और हरे में फ़र्क नहीं कर पाते, और टेक्स्ट export की फ़ाइल में भी चलता है।

threshold के हिसाब से सादे रंग के लिए विजेट पर conditional formatting तेज़ है और SAQL नहीं चाहिए।
