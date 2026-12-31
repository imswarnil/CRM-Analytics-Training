---
title: 'asEquality: SAQL क्वेरी में फ़िल्टर बाइंड करें'
description: 'SAQL क्वेरी में asEquality पूरी फ़िल्टर शर्त लिखता है: फ़ील्ड, ऑपरेटर और चुनी वैल्यू। जानें कि वह एक, कई या कोई वैल्यू न होने को कैसे सँभालता है।'
lang: hi
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: SAQL क्वेरी फ़िल्टर करें
icon: funnel
permalink: "/hi/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: SAQL क्वेरी अलग दिखती है
- at: 1210
  label: SAQL फ़िल्टर कैसे लिखता है
- at: 1238
  label: फ़ील्ड का नाम क्वेरी में नहीं है
- at: 1256
  label: asEquality शर्त लिखता है
- at: 1288
  label: ग्रुप और क्रम के ऐसे ही फ़ंक्शन
questions:
- q: asEquality एक वैल्यू और कई वैल्यू के लिए क्या लौटाता है?
  a: एक वैल्यू के लिए field == value लिखता है। लिस्ट के लिए सारी वैल्यू के साथ in ऑपरेटर इस्तेमाल करता है।
- q: कोई रो न चुनी हो तो asEquality क्या करता है?
  a: वह ऐसी शर्त लिखता है जो सब कुछ मान लेती है, इसलिए क्वेरी फ़िल्टर नहीं होती। अगर रो चुनी हो और उसकी वैल्यू null हो, तो वह is null पर फ़िल्टर करता है।
- q: SAQL क्वेरी का group by कौन सा फ़ंक्शन बाइंड करता है?
  a: asGrouping। वह एक फ़ील्ड, या ब्रैकेट के बीच कई फ़ील्ड, SAQL के ज़रूरी रूप में लिखता है।
snippets:
- title: हर चुनी stage से फ़िल्टर करें
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: फ़िल्टर क्या बन जाता है
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: Filter interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
SAQL में फ़िल्टर एक वाक्य है: `filter q by` फ़ील्ड, ऑपरेटर और वैल्यू। बाइंडिंग को वह वाक्य लिखना होता है, इसलिए यहाँ `asObject` काम नहीं आता।

`asEquality("StageName")` यह आपके लिए करता है। आप argument में फ़ील्ड का नाम देते हैं। फ़ंक्शन ऑपरेटर जोड़ता है और वैल्यू को सही रूप में रखता है। इसीलिए बाइंडिंग के बाहर क्वेरी में कोई फ़ील्ड नाम नहीं दिखता, जो पहली बार अजीब लगता है।

वह क्या लिखता है, यह डेटा पर निर्भर है:

- `cell` से एक वैल्यू: फ़ील्ड बराबर वैल्यू
- `column` से लिस्ट: फ़ील्ड लिस्ट में
- कोई सेलेक्शन नहीं: ऐसी शर्त जो हर रो को जाने देती है

SAQL के दूसरे हिस्सों के भी इसी तरह के फ़ंक्शन हैं: `asGrouping`, `asOrder`, `asProjection`, `asRange` और `asDateRange`।

argument उस क्वेरी का फ़ील्ड है जिसे आप फ़िल्टर कर रहे हैं। उसका नाम सोर्स क्वेरी के फ़ील्ड से अलग हो सकता है, इसलिए बाइंडिंग कॉपी करते समय दोनों नाम जाँचें।
