---
title: बाइंडिंग से SOQL क्वेरी को कैसे फ़िल्टर करें
description: डैशबोर्ड में चुनी वैल्यू लाइव SOQL क्वेरी को भेजें। join फ़ंक्शन कोट्स वाली वह लिस्ट बनाता है जो WHERE क्लॉज़ को चाहिए।
lang: hi
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: SOQL क्वेरी फ़िल्टर करें
icon: plug-zap
permalink: "/hi/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: SOQL step पहचानें
- at: 885
  label: बाइंडिंग वाला WHERE क्लॉज़
- at: 912
  label: column फ़ंक्शन क्या लौटाता है
- at: 928
  label: join कोट्स और कॉमा जोड़ता है
- at: 966
  label: लाइव डेटा और डेटासेट अलग हो सकते हैं
questions:
- q: SOQL क्वेरी के अंदर column के साथ asObject क्यों नहीं चलता?
  a: SOQL क्वेरी टेक्स्ट है और उसे सिंगल कोट्स वाली, कॉमा से अलग वैल्यू चाहिए। join फ़ंक्शन लिस्ट से वह टेक्स्ट बनाता है।
- q: direct query बगल के डेटासेट चार्ट से कम stage दिखाती है। क्या यह bug है?
  a: हमेशा नहीं। direct query लाइव रिकॉर्ड पढ़ती है, और डेटासेट उतना पुराना है जितना उसका आख़िरी रन। तब से कोई stage बदल सकती है।
snippets:
- title: सेलेक्शन के साथ चलने वाली SOQL क्वेरी
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: join क्या करता है
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: Data manipulation functions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
direct query सीधे Salesforce जाती है, इसलिए उसका टेक्स्ट सही SOQL होना चाहिए। बाइंडिंग से आई लिस्ट सही SOQL नहीं है। वैल्यू को सिंगल कोट्स और कॉमा चाहिए।

`join` वह काम करता है। वह लिस्ट लेता है और आइटम के बीच एक token रखता है। `','` को token बनाएँ, तो तीन stage बीच में कोट्स वाला एक टेक्स्ट बन जाती हैं। पहला और आख़िरी कोट आप खुद लिखते हैं, बाइंडिंग के आसपास।

1. `column` चुने stage के नाम इकट्ठा करता है।
2. `join` उनके बीच token रखता है।
3. `asString` नतीजा क्वेरी में लिखता है।

अगर कुछ न चुना हो, तो क्वेरी के पास कोई काम की वैल्यू नहीं होती। सोर्स को required selection बनाएँ, या default जोड़ें।

उदाहरण में तीन stage चुनी हैं और सिर्फ़ दो वापस आती हैं। डेटासेट लाइव रिकॉर्ड से पुराना था। अपने यूज़र को बताएँ कि कौन से चार्ट लाइव हैं, वरना वे गलती बताएँगे।

एक नया फ़ंक्शन `asSQLWhere` भी है, जो SOQL के लिए पूरी शर्त लिख सकता है।
