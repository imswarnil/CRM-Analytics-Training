---
title: 'Dynamic reference line: लक्ष्य के लिए छिपी क्वेरी'
description: 50 लाख के तय लक्ष्य की जगह लाइव औसत लगाएँ। ऐसी क्वेरी बनाएँ जो किसी विजेट पर न हो, उसे पेज से बाहर रखें, और उसकी ID व मेज़र का नाम नोट करें।
lang: hi
section: bindings
number: 18
slug: how-to-calculate-a-hidden-average
nav: लक्ष्य की छिपी क्वेरी
icon: target
permalink: "/hi/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1131.8
end: 1312.4
moments:
- at: 1131
  label: सेलेक्शन के साथ चलने वाला लक्ष्य
- at: 1181
  label: कौन सा डैशबोर्ड इस्तेमाल करें
- at: 1232
  label: औसत वाली क्वेरी बनाएँ
- at: 1271
  label: मेज़र का नाम जाँचें
- at: 1300
  label: यह result बाइंडिंग क्यों है
questions:
- q: क्वेरी किसी विजेट पर नहीं है। क्या दूसरे विजेट उसे इस्तेमाल कर सकते हैं?
  a: हाँ। वह डैशबोर्ड के साथ चलती है, और result बाइंडिंग उसकी रो इस्तेमाल कर सकती है।
- q: बाइंडिंग के लिए मेज़र का सही नाम कैसे पता करेंगे?
  a: क्वेरी का SAQL व्यू खोलें और as के बाद का alias देखें। Amount का औसत आम तौर पर avg_Amount होता है।
snippets:
- title: लक्ष्य के पीछे की क्वेरी
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: reference line और लेबल सेट करें
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
तय वैल्यू वाली reference line हर industry के लिए एक ही बात कहती है। बेहतर लाइन अभी चुनी हुई चीज़ का औसत दिखाती है।

आपको उसे निकालने वाली क्वेरी चाहिए:

1. चार्ट वाले डेटासेट पर ही क्वेरी बनाएँ। तब फ़ेसेटिंग उसे सेलेक्शन के साथ रखती है।
2. बिना ग्रुपिंग के amount का औसत चुनें। वह एक रो लौटाती है।
3. उसका SAQL व्यू खोलें और मेज़र का नाम नोट करें, जैसे `avg_Amount`।
4. क्वेरी को पेज पर न रखें।

जो क्वेरी पेज पर नहीं है उस पर कोई क्लिक नहीं कर सकता, इसलिए बाइंडिंग को `.result` इस्तेमाल करना होगा।

आज आप बिना कोड के भी dynamic reference line बना सकते हैं।
