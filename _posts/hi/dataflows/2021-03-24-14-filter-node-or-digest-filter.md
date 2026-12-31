---
title: डेटाफ़्लो का filter नोड या sfdcDigest फ़िल्टर?
description: sfdcDigest नोड का फ़िल्टर दूसरे डेटासेट की रो भी हटा सकता है। जानें कि filter नोड कब लगाएँ और सोर्स ऑब्जेक्ट को कब फ़िल्टर करें।
lang: hi
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: filter नोड या digest
icon: funnel
permalink: "/hi/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: filter नोड जोड़ें
- at: 1410
  label: digest पर फ़िल्टर का खतरा
- at: 1473
  label: जान-बूझकर सोर्स पर फ़िल्टर करें
questions:
- q: डेटासेट तक पहुँचने से पहले Salesforce डेटा को किन लेवल पर फ़िल्टर कर सकते हैं?
  a: connected object पर, जो उसे इस्तेमाल करने वाली हर चीज़ से रो हटाता है, या filter नोड में, जो सिर्फ़ डेटाफ़्लो की उस शाखा पर असर करता है।
- q: sfdcDigest नोड का फ़िल्टर किसी दूसरी टीम को क्यों चौंका सकता है?
  a: डेटा सिंक एक सिंक किया ऑब्जेक्ट कई डेटाफ़्लो को दे सकता है। वहाँ लगा फ़िल्टर वे रो हटा सकता है जो किसी दूसरे डेटासेट को चाहिए।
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
