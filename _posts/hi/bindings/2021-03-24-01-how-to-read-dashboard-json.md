---
title: डैशबोर्ड JSON कैसे पढ़ें
description: CRM Analytics डैशबोर्ड के पीछे का JSON खोलें और उसके विजेट, क्वेरी, ग्लोबल फ़िल्टर और connected data sources ढूँढें, जहाँ बाइंडिंग जाती हैं।
lang: hi
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: डैशबोर्ड JSON
icon: braces
permalink: "/hi/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: डैशबोर्ड का JSON खोलें
- at: 77
  label: डैशबोर्ड लोड होने पर क्या होता है
- at: 126
  label: लाइव सोर्स पर जाने वाली क्वेरी
- at: 230
  label: असली डैशबोर्ड फ़ाइल का टूर
- at: 283
  label: step और विजेट
- at: 333
  label: विजेट अपनी क्वेरी का नाम कैसे लेता है
questions:
- q: चार्ट गलत डेटा दिखाए तो डैशबोर्ड JSON में कहाँ देखेंगे?
  a: पहले विजेट ढूँढें और उसकी step property पढ़ें। फिर steps के नीचे वह नाम ढूँढें, जहाँ क्वेरी, उसके फ़िल्टर और उसका टाइप हैं।
- q: step और विजेट में क्या फ़र्क है?
  a: step वह क्वेरी है जो डेटा लाती है। विजेट वह है जो यूज़र देखता है, जैसे चार्ट या टेबल, और वह एक step की ओर इशारा करता है।
- q: डैशबोर्ड JSON में ग्लोबल फ़िल्टर कैसे पहचानेंगे?
  a: वह state नोड के लेवल पर filters सेक्शन में होता है, किसी एक step की क्वेरी के अंदर नहीं।
snippets:
- title: डैशबोर्ड फ़ाइल के हिस्से
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: Dashboard JSON Developer Guide
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
हर डैशबोर्ड JSON फ़ाइल के रूप में स्टोर होता है। एडिट मोड में उसे खोलने के लिए Ctrl+E, या Mac पर Cmd+E दबाएँ। आपको डैशबोर्ड का edit एक्सेस चाहिए।

बाइंडिंग के लिए ये हिस्से मायने रखते हैं:

- **steps**: क्वेरी। स्क्रीन पर अब "query" लिखा होता है, पर फ़ाइल में अब भी "step" है।
- **widgets**: चार्ट, टेबल, toggle और टेक्स्ट, हर एक की अपनी सेटिंग।
- **filters**: डैशबोर्ड के ग्लोबल फ़िल्टर।
- **dataSourceLinks**: डेटासेट के बीच के कनेक्शन।
- **datasets**: इस्तेमाल हो रहे हर डेटासेट का नाम और ID।

विजेट डेटा नहीं रखता। उसकी step property क्वेरी का नाम देती है, और वह नाम आपको steps के नीचे सही जगह पर ले जाता है। ज़्यादातर बदलाव इसी छोटी खोज से शुरू होते हैं।

लेबल, नंबर फ़ॉर्मेट और रंग डेटासेट के XMD से भी आ सकते हैं, इसलिए सब कुछ इस फ़ाइल में मिलने की उम्मीद न करें।

JSON बदलने से पहले डैशबोर्ड सेव करें। एक गायब कॉमा उसे तोड़ने के लिए काफ़ी है।
