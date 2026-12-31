---
title: चार्ट क्वेरी में बाइंडिंग पेस्ट करके टेस्ट करें
description: तैयार बाइंडिंग चार्ट के groups में कॉपी करें, डबल कोट्स जोड़ें, क्वेरी और विजेट में column map साफ़ करें और toggle टेस्ट करें।
lang: hi
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: पेस्ट और टेस्ट
icon: clipboard-check
permalink: "/hi/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: बाइंडिंग कॉपी करें
- at: 1013
  label: group बदलें और कोट्स जोड़ें
- at: 1036
  label: क्वेरी में column map
- at: 1072
  label: विजेट में column map
- at: 1119
  label: दोनों जगह क्यों
- at: 1171
  label: toggle टेस्ट करें
questions:
- q: आप बाइंडिंग पेस्ट करते हैं और एडिटर invalid JSON बताता है। क्या भूल गए?
  a: आम तौर पर उसके आसपास के डबल कोट्स। पूरी बाइंडिंग JSON में एक टेक्स्ट वैल्यू होनी चाहिए।
- q: विजेट का नहीं, क्वेरी का column map कब मायने रखता है?
  a: जब कोई चार्ट डिलीट करके क्वेरी को पेज पर दोबारा खींचता है। नया विजेट क्वेरी का map कॉपी करता है।
snippets:
- title: पहले और बाद में
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: Group interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
एडिटर बाइंडिंग लिखता है, पर उसे सही जगह आपको ही रखना है।

1. बाइंडिंग कॉपी करें।
2. क्वेरी में `groups` ढूँढें और पूरी वैल्यू डिलीट करें, square brackets सहित। बाइंडिंग पहले से लिस्ट लौटाती है।
3. डबल कोट्स का जोड़ा लिखें और बाइंडिंग उनके बीच पेस्ट करें। एडिटर उन्हें आपके लिए नहीं जोड़ता।
4. क्वेरी में `columnMap` तक scroll करें और उसका अंदर का हिस्सा `null` से बदलें।
5. विजेट वाला हिस्सा खोलें और वहाँ भी यही करें।
6. सेव करें, प्रीव्यू खोलें और दोनों विकल्पों पर क्लिक करें।

अभी सिर्फ़ ग्रुपिंग बदलती है, और मेज़र अब भी amount का जोड़ है। इस समय आप यही चाहते हैं: एक बदलाव, एक टेस्ट।

अगर चार्ट एरर दिखाए, तो पहले विजेट का column map देखें। क्वेरी वाला साफ़ करके दूसरा भूल जाना आसान है। पुराना map अब भी ऐसे फ़ील्ड का नाम लेता है जो रिज़ल्ट में नहीं है।
