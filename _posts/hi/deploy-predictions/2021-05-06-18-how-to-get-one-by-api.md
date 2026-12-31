---
title: 'API से प्रेडिक्शन: स्कोर, वजहें, सुधार'
nav: API से predict करें
description: दूसरा सिस्टम Salesforce को फ़ील्ड वैल्यू भेजता है और प्रेडिक्शन पाता है। request देखें, और वजहों व सुधारों के लिए ज़रूरी सेटिंग।
lang: hi
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/hi/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: प्रेडिक्शन का तीसरा तरीका
- at: 1010
  label: फ़ील्ड भेजें, जवाब पाएँ
- at: 1023
  label: जो डेटाफ़्लो नहीं लौटाता
- at: 1039
  label: documentation कहाँ मिलेगी
- at: 1068
  label: तीनों तरीके साथ
questions:
- q: आपकी API कॉल स्कोर लौटाती है पर वजहें नहीं। क्यों?
  a: 'API वर्ज़न 50.0 से default में सिर्फ़ प्रेडिक्शन लौटता है। सेटिंग में और माँगें: टॉप वजहों के लिए maxMiddleValues और सुधारों के लिए maxPrescriptions।'
- q: एक API request में कितने Salesforce रिकॉर्ड स्कोर कर सकते हैं?
  a: 200 record ID तक। ज़्यादा के लिए उन्हें कई request में बाँटें या bulk स्कोरिंग जॉब लगाएँ।
snippets:
- title: POST /smartdatadiscovery/predict की request
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: REST request से प्रेडिक्शन पाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
कोई web shop या planning टूल वही प्रेडिक्शन इस्तेमाल कर सकता है। वह Salesforce को तीन चीज़ों वाली request भेजता है: प्रेडिक्शन की ID, कॉलम के नाम, और वैल्यू की एक या ज़्यादा रो। जवाब में हर रो का एक प्रेडिक्शन होता है, उसी क्रम में।

प्रेडिक्शन उस ऑब्जेक्ट का हो, तो आप Salesforce रिकॉर्ड की ID भी भेज सकते हैं। तब Salesforce वैल्यू खुद पढ़ता है।

API स्कोर, मुख्य वजहें और सुझाए सुधार लौटा सकता है। आख़िरी दो आपको सेटिंग में माँगने पड़ते हैं। इस वीडियो का डेटाफ़्लो सिर्फ़ स्कोर देता है।

आपको Einstein Discovery वाला license चाहिए, और कॉल बनाने के लिए developer।

अब आप तीनों तरीके जानते हैं:

- **रिकॉर्ड पेज**, एक रिकॉर्ड के फ़ैसले के लिए
- **डेटासेट**, लिस्ट, डैशबोर्ड और चुपचाप टेस्ट के लिए
- **API**, Salesforce के बाहर की हर चीज़ के लिए

तीनों वही मॉडल इस्तेमाल कर सकते हैं, इसलिए आप एक बार ट्रेन करें और यूज़र के लायक जगह चुनें।
