---
title: रेसिपी में Discovery Predict से रो स्कोर करें
nav: Discovery Predict
description: डेटासेट की हर रो में Einstein Discovery प्रेडिक्शन जोड़ें। deploy किया प्रेडिक्शन चुनें, फ़ील्ड map करें और तय करें कि कितनी वजहें जोड़नी हैं।
lang: hi
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/hi/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: प्रेडिक्शन वाली रेसिपी
- at: 41
  label: फ़ील्ड map करें
- at: 65
  label: टॉप predictor और सुधार
- at: 97
  label: स्टेप छोटे में
questions:
- q: रेसिपी में Discovery Predict इस्तेमाल करने से पहले क्या चाहिए?
  a: deploy किया प्रेडिक्शन, और मॉडल के हर अपेक्षित फ़ील्ड के लिए एक कॉलम। नाम अलग हों, तो mapping स्टेप में जोड़ें।
- q: प्रेडिक्शन रिकॉर्ड पेज पर पहले से है, तो रेसिपी में रो स्कोर क्यों करें?
  a: रिकॉर्ड पेज एक रिकॉर्ड में मदद करता है। डेटासेट के स्कोर से आप सारे रिकॉर्ड को साथ सॉर्ट, फ़िल्टर और चार्ट कर सकते हैं, जैसे सबसे ज़्यादा जोखिम वाली डील।
links:
- title: 'Salesforce Blogger: रेसिपी में predict नोड'
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
आपके पास Einstein Discovery का प्रेडिक्शन हो, तो रेसिपी उसे हर रो पर लगा सकती है और स्कोर को साधारण फ़ील्ड के रूप में सेव कर सकती है।

1. जिस डेटासेट को स्कोर करना है उसे लोड करें।
2. Transform नोड जोड़ें और **Discovery Predict** चुनें।
3. deploy किया प्रेडिक्शन चुनें।
4. उसके फ़ील्ड map करें। उदाहरण का मॉडल पाँच चाहता है, जैसे item, month और promotion। नाम एक जैसे हों तब भी हर जोड़ी जाँचें।
5. चुनें कि कितने टॉप predictor जोड़ें, तीन तक, और सुधार जोड़ें या नहीं। सुधार हर तरह के मॉडल के साथ नहीं चलते।
6. Apply पर क्लिक करें, फिर output नोड जोड़ें।

नए कॉलम हैं स्कोर, उस पर असर के साथ मुख्य वजहें, और सुझाए action।

वजहें तभी जोड़ें जब कोई डैशबोर्ड उन्हें दिखाए। हर एक और कॉलम लाती है।

स्कोर आख़िरी रन जितने पुराने हैं। मॉडल या डेटा बदले, तो किसी के नंबर इस्तेमाल करने से पहले रेसिपी दोबारा चलाएँ।
