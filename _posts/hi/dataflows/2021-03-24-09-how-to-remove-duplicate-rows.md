---
title: डेटाफ़्लो में duplicate रो कैसे हटाएँ
description: हर रिकॉर्ड की सिर्फ़ नई रो रखें। तारीख़ से descending सॉर्ट करें, computeRelative से सबसे नई रो मार्क करें, फिर filter नोड से बाकी हटाएँ।
lang: hi
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: duplicate रो हटाएँ
icon: copy-x
permalink: "/hi/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'लक्ष्य: हर opportunity की एक रो'
- at: 58
  label: दूसरा computeRelative नोड जोड़ें
- at: 86
  label: descending सॉर्ट करें ताकि नई पहले हो
- at: 177
  label: देखें कि flag कैसे काम करता है
- at: 254
  label: flag पर फ़िल्टर करें
- at: 344
  label: दोनों डेटासेट जाँचें
questions:
- q: डेटाफ़्लो में हर ग्राहक का सिर्फ़ सबसे नया रिकॉर्ड कैसे रखेंगे?
  a: computeRelative नोड में ग्राहक से partition करें और तारीख़ से descending सॉर्ट करें। जिस रो की कोई पिछली रो नहीं उसे मार्क करें, फिर filter नोड से सिर्फ़ मार्क वाली रखें।
- q: Status Open वाली रो रखने वाला filter नोड कैसे लिखेंगे?
  a: Status:EQ:Open, बिना कोट्स के। तुलना case-sensitive है। आप Use SAQL चालू करके SAQL शर्त भी लिख सकते हैं।
snippets:
- title: 'filter नोड: सबसे नई रो रखें'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
आपके पास हर opportunity की कई रो हैं और सिर्फ़ सबसे नई चाहिए। "last" फ़ंक्शन नहीं है, इसलिए उल्टा सॉर्ट करें।

1. उसी लोड किए डेटासेट से computeRelative नोड जोड़ें।
2. opportunity से partition करें, और स्नैपशॉट तारीख़ से **descending** क्रम दें। अब सबसे नई रो अपने ग्रुप में पहली है।
3. DupFlag नाम का फ़ील्ड जोड़ें। वह पिछली रो से opportunity name लेता है, default "N/A" के साथ।
4. सबसे नई रो के पहले कुछ नहीं, इसलिए उसे "N/A" मिलता है। हर पुरानी रो को नाम मिलता है।
5. `DupFlag:EQ:N/A` वाला filter नोड जोड़ें।
6. नतीजे को नए डेटासेट के रूप में register करें।

एक लोड किया डेटासेट दो शाखाओं को दे सकता है। दोबारा लोड करने की ज़रूरत नहीं।

filter का अपना छोटा syntax है, बिना कोट्स के। बड़े-छोटे अक्षर मायने रखते हैं। नतीजा खाली हो, तो पहले यही जाँचें।

रन के बाद दोनों डेटासेट को टेबल के रूप में खोलें। पहले में सारे महीने हैं। दूसरे में हर opportunity की एक रो होनी चाहिए।
