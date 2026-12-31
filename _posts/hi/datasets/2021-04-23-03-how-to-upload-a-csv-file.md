---
title: CRM Analytics में CSV फ़ाइल कैसे अपलोड करें
nav: CSV फ़ाइल अपलोड
description: कुछ क्लिक में CSV फ़ाइल को डेटासेट बनाएँ, टेक्स्ट होने वाले नंबर को ठीक करें, और जानें कि बार-बार के अपलोड को कैसे automate करें।
lang: hi
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: "/hi/datasets/how-to-upload-a-csv-file/"
video: "-0mp2mUjyVI"
start: 398.4
end: 702.2
moments:
- at: 398
  label: सैंपल फ़ाइल
- at: 454
  label: अपलोड शुरू करें
- at: 496
  label: schema फ़ाइल
- at: 523
  label: मेज़र को डाइमेंशन करें
- at: 625
  label: बार-बार के अपलोड automate करें
questions:
- q: आपने CSV अपलोड की और zip code मेज़र बन गया। क्या करेंगे?
  a: अपलोड पूरा करने से पहले preview स्क्रीन पर फ़ील्ड को डाइमेंशन करें। नंबर के रूप में आगे के ज़ीरो खो सकते हैं, और zip code जोड़ने का कोई मतलब नहीं।
- q: CSV अपलोड में metadata फ़ाइल किसके लिए है?
  a: 'वह एक JSON फ़ाइल है जो हर कॉलम बताती है: नाम, टाइप, date फ़ॉर्मेट और एक फ़ील्ड में कई वैल्यू जैसे विकल्प। जब अपलोड स्क्रीन पर ज़रूरी सेटिंग न मिले, तो इसे एडिट करें।'
- q: रोज़ का CSV लोड कैसे automate करेंगे?
  a: ETL टूल या External Data API को कॉल करने वाली script से। GitHub का open source टूल Dataset Utils भी फ़ाइल लोड कर सकता है, पर उसका official support नहीं है।
snippets:
- title: metadata फ़ाइल में कॉलम को multi-value मार्क करें
  lang: json
  code: |
    {
      "fullyQualifiedName": "Partners.Regions",
      "name": "Regions",
      "label": "Regions",
      "type": "Text",
      "isMultiValue": true,
      "multiValueSeparator": ";"
    }
links:
- title: 'GitHub: Analytics Cloud Dataset Utils'
  url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
बाहर का डेटा लाने का सबसे तेज़ तरीका CSV अपलोड है, जैसे फ़ाइनेंस सिस्टम से निकले invoice amount।

1. Analytics Studio में **Create**, फिर **Dataset**, फिर **CSV File** चुनें।
2. फ़ाइल चुनें, डेटासेट को नाम दें और वह ऐप चुनें जिसमें वह रहेगा।
3. preview जाँचें। हर कॉलम डाइमेंशन, मेज़र या तारीख़ है।
4. गलत अंदाज़ा ठीक करें, फिर अपलोड करें।

स्टेप 3 में लोग जल्दी करते हैं। zip code नंबर जैसा दिखता है, इसलिए वह मेज़र बनकर आ सकता है। आप उससे ग्रुप करना चाहते हैं, जोड़ना नहीं, इसलिए उसे डाइमेंशन करें।

कुछ सेटिंग स्क्रीन पर नहीं हैं, जैसे कई वैल्यू रखने वाला कॉलम। उनके लिए schema फ़ाइल डाउनलोड करें, एडिट करें और डेटा के साथ दोबारा अपलोड करें।

अपलोड एक बार होता है। उसके पीछे कोई रेसिपी या डेटाफ़्लो नहीं, इसलिए कुछ उसे refresh नहीं करता। फ़ाइल रोज़ आती हो, तो लोड automate करें। Dataset Utils यह कर सकता है, पर उसका official support नहीं।
