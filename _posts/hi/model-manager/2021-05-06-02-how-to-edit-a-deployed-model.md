---
title: डिप्लॉय किया मॉडल एडिट करें और prediction ID पाएँ
nav: मॉडल सेटिंग बदलें
description: Model Manager में बिना दोबारा डिप्लॉय किए गायब कॉलम ठीक करें, मॉडल बंद करें, उसकी स्टोरी खोलें और prediction ID कॉपी करें।
lang: hi
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: "/hi/model-manager/how-to-edit-a-deployed-model/"
video: CMAFDfxLQLc
start: 129.9
end: 298.6
moments:
- at: 129
  label: प्रेडिक्शन की लिस्ट पढ़ें
- at: 170
  label: field map में गायब कॉलम ठीक करें
- at: 200
  label: मॉडल बंद करें या उसकी स्टोरी खोलें
- at: 256
  label: prediction ID कॉपी करें
- at: 271
  label: रिकॉर्ड स्कोर करें और रोज़ की लिमिट
questions:
- q: Apex या REST से प्रेडिक्शन कॉल करने के लिए जो ID चाहिए, वह कहाँ मिलती है?
  a: Model Manager में प्रेडिक्शन की सेटिंग खोलें। prediction definition ID वहीं दिखती है, और वह 1OR से शुरू होती है।
- q: प्रेडिक्शन पर missing columns की चेतावनी है। पहले क्या जाँचेंगे?
  a: field map। हो सकता है कोई मॉडल कॉलम map न हो, या map किया Salesforce फ़ील्ड खाली हो या उसका नाम बदल गया हो। दोबारा डिप्लॉय करने की जगह सेटिंग में mapping सुधारें।
- q: terminal state क्या है?
  a: वह शर्त जो बताती है कि रिकॉर्ड पूरा हो गया, जैसे opportunity पर Closed का true होना। सिर्फ़ पूरे हुए रिकॉर्ड का असली नतीजा होता है जिससे प्रेडिक्शन की तुलना हो सके।
snippets:
- title: REST से प्रेडिक्शन माँगें (POST .../smartdatadiscovery/predict)
  lang: json
  code: |
    {
      "predictionDefinition": "yourPredictionDefinitionId",
      "type": "RawData",
      "columnNames": ["Amount", "Region", "Lead_Source"],
      "rows": [["25000", "Germany", "Web"]]
    }
links:
- title: 'Trailhead: REST रिक्वेस्ट से प्रेडिक्शन पाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
किसी प्रेडिक्शन पर क्लिक करके उसके मॉडल देखें। अगर कई हैं, तो नंबर बताता है कि वे किस क्रम में आज़माए जाते हैं।

सेटिंग के दो सेट हैं, और लोग अक्सर उन्हें मिला देते हैं:

1. **मॉडल सेटिंग** में field map, segment filter और actionable variables रहते हैं। जब चेतावनी कहे कि कोई कॉलम गायब है, तो यहाँ आएँ।
2. **प्रेडिक्शन सेटिंग** में ऑब्जेक्ट, स्कोर पाने वाला फ़ील्ड और terminal state रहते हैं।

मॉडल के बगल का मेन्यू उसे बंद करने या जिस स्टोरी से वह बना उसे खोलने भी देता है। यह तब काम आता है जब महीनों बाद कोई मॉडल मिले और किसी को याद न हो कि कैसे बना था। जहाँ वीडियो "story" कहता है, वहाँ Salesforce अब ज़्यादातर "model" कहता है।

प्रेडिक्शन सेटिंग में prediction ID भी दिखती है। जब कोई डेवलपर API से प्रेडिक्शन कॉल करना चाहे, तो उसे कॉपी करें।

आप यहाँ से रिकॉर्ड स्कोर भी कर सकते हैं। हर 24 घंटे की एक लिमिट है। अगर बड़ा जॉब वहाँ पहुँच जाए, तो स्कोरिंग रुक जाती है और अगले दिन आगे बढ़ती है।
