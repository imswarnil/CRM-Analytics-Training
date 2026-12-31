---
title: डेटाफ़्लो का filter नोड या sfdcDigest फ़िल्टर?
description: sfdcDigest नोड का फ़िल्टर दूसरे डेटासेट की रो भी हटा सकता है। filter नोड लगाएँ, और default वैल्यू व fiscal year offset सेट करना सीखें।
lang: hi
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: filter नोड या digest
icon: funnel
permalink: "/hi/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: filter नोड जोड़ें
- at: 1410
  label: digest पर फ़िल्टर का खतरा
- at: 1473
  label: जान-बूझकर सोर्स पर फ़िल्टर करें
- at: 1486
  label: गायब फ़ील्ड जोड़ें
- at: 1499
  label: fiscal month offset सेट करें
- at: 1521
  label: डाइमेंशन की default वैल्यू
questions:
- q: डेटासेट तक पहुँचने से पहले Salesforce डेटा को किन लेवल पर फ़िल्टर कर सकते हैं?
  a: connected object पर, जो उसे इस्तेमाल करने वाली हर चीज़ से रो हटाता है, या filter नोड में, जो सिर्फ़ डेटाफ़्लो की उस शाखा पर असर करता है।
- q: कंपनी का fiscal year अक्टूबर से शुरू होता है। क्या बदलेंगे?
  a: डेटाफ़्लो में date फ़ील्ड पर fiscal month offset 9 रखें। एक डेटासेट की सारी तारीख़ों पर वही offset लगाएँ, वरना fiscal फ़िल्टर गलत नतीजे दे सकते हैं।
- q: region से ग्रुप किए बार चार्ट में कुछ रो गायब हैं। वजह क्या हो सकती है?
  a: null region वाली रो। डाइमेंशन को N/A जैसी default वैल्यू दें, ताकि वे अपने ग्रुप के रूप में दिखें।
snippets:
- title: SAQL वाला filter नोड
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: Salesforce डेटा को CRM Analytics में लाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
sfdcDigest नोड में filter conditions का एक बॉक्स है। इसके साथ सावधान रहें। डेटा सिंक के साथ कई डेटाफ़्लो एक सिंक किया ऑब्जेक्ट साझा कर सकते हैं। अपने डेटासेट के लिए opportunity को इस साल तक सीमित करें, तो सारे साल चाहने वाली दूसरी टीम की रो जा सकती हैं और उसे पता नहीं चलेगा क्यों।

एक आसान नियम:

- **एक डेटासेट** को फ़िल्टर करने के लिए digest के बाद filter नोड जोड़ें।
- रो को **हर डेटासेट** से बाहर रखने के लिए सिंक सेटिंग में connected object को फ़िल्टर करें। यह जान-बूझकर करें, और दूसरों को बताएँ।

digest नोड फिर भी वह जगह है जहाँ आप फ़ील्ड सेट करते हैं:

- **गायब फ़ील्ड:** उसे यहाँ चुनें, और वह अगले नोड में जाता है।
- **Fiscal year:** कोई date फ़ील्ड खोलें और fiscal month offset रखें। यह जनवरी के बाद के महीनों की संख्या है, इसलिए अक्टूबर 9 है।
- **Default वैल्यू:** हर डाइमेंशन को "N/A" जैसा default दें। खाली वैल्यू ग्रुप से गायब हो सकती हैं।
- **Multi-select picklist:** उसे multi-value मार्क करें और separator सेट करें।
