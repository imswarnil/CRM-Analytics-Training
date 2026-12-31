---
title: गेज चार्ट में इस तिमाही का amount कैसे दिखाएँ
nav: मौजूदा तिमाही गेज
description: relative date से एक क्वेरी को मौजूदा तिमाही पर फ़िल्टर करें, टोटल को गेज में दिखाएँ, और क्वेरी एडिट के लिए खोलने के तीन तरीके सीखें।
lang: hi
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/hi/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: मौजूदा तिमाही का टोटल
- at: 1435
  label: बिना ग्रुप के amount का जोड़
- at: 1447
  label: डेट फ़िल्टर के विकल्प
- at: 1476
  label: current quarter चुनें
- at: 1489
  label: क्वेरी एडिट करने के तीन तरीके
- at: 1520
  label: गेज पर बदलें
questions:
- q: absolute और relative डेट फ़िल्टर में क्या फ़र्क है?
  a: absolute फ़िल्टर की तारीख़ें तय हैं और हाथ से बदलनी पड़ती हैं। relative, जैसे current quarter, कैलेंडर के साथ आगे बढ़ता है।
- q: सादे नंबर से गेज कब बेहतर है?
  a: जब तुलना के लिए कोई टारगेट या रेंज हो। उसके बिना number विजेट कम जगह में वही बात कहता है।
snippets:
- title: मौजूदा तिमाही का कुल amount
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
मैनेजर अक्सर पहले एक नंबर पूछते हैं: इस तिमाही में कितना है?

1. चार्ट विजेट जोड़ें और उसकी क्वेरी खोलें। उसे "Current quarter amount" कहें।
2. amount का जोड़ लें और ग्रुप हटाएँ, ताकि एक टोटल बचे।
3. close date पर फ़िल्टर जोड़ें और लिस्ट से **current quarter** चुनें।
4. Done दबाएँ।

डेट फ़िल्टर के कई प्रकार हैं। तैयार अवधियाँ और relative dates कैलेंडर के साथ चलती हैं। absolute तारीख़ें वहीं रहती हैं।

टोटल दिखाने के लिए अकेला बार कमज़ोर तरीका है। क्वेरी दोबारा खोलें, सुझाए चार्ट देखें और गेज चुनें। टाइटल और गहरी theme जोड़ें।

क्वेरी में लौटने के तीन रास्ते हैं: विजेट पर double-click, उसका edit विकल्प, या कैनवस की लिस्ट में क्वेरी ढूँढना।

अगर नतीजा खाली है, तो फ़िल्टर से पहले अपना डेटा देखें। प्रैक्टिस डेटासेट अक्सर सालों पुराने होते हैं और मौजूदा तिमाही में कोई डील नहीं होती।
