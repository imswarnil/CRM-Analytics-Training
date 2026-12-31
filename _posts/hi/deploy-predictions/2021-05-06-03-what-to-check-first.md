---
title: Einstein Discovery मॉडल deploy करने से पहले की checklist
nav: Deploy से पहले checklist
description: 'deployment wizard क्या माँगता है: नाम, टारगेट, फ़ील्ड mapping, segment और रिकॉर्ड की end state। फिर Model Manager में उस पर नज़र रखें।'
lang: hi
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/hi/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: deployment क्या माँगता है
- at: 482
  label: मॉडल और फ़ील्ड mapping
- at: 501
  label: रिकॉर्ड की end state
- at: 532
  label: Model Manager में नज़र रखें
questions:
- q: deployment के लिए कौन सी जानकारी तैयार रखनी चाहिए?
  a: ऑब्जेक्ट, मॉडल के हर वेरिएबल के लिए फ़ील्ड, कोई segment हो तो, यूज़र के बदलने लायक फ़ील्ड, और वह नियम जो बताए कि रिकॉर्ड कब पूरा हुआ।
- q: deployment के बाद Model Manager में क्या कर सकते हैं?
  a: usage और statistics देखें, प्रेडिक्शन के नीचे के मॉडल एडिट करें, accuracy template बनाएँ और bulk में रिकॉर्ड स्कोर करें।
---
deployment आख़िरी और सबसे छोटा स्टेप है। wizard खोलने से पहले अपने जवाब जुटा लें, और पहले डेटा व मॉडल की metrics जाँचें।

- प्रेडिक्शन का नाम क्या है?
- क्या वह किसी Salesforce ऑब्जेक्ट को मिलता है, या किसी ऑब्जेक्ट के बाहर, डेटाफ़्लो में या API से इस्तेमाल होता है?
- वह कौन से मॉडल इस्तेमाल करता है?
- ऑब्जेक्ट का कौन सा फ़ील्ड मॉडल के हर कॉलम का है?
- एक मॉडल है, या हर segment का एक, जैसे हर region का एक?
- क्या आप स्कोर फ़ील्ड में रखना चाहते हैं?
- रिकॉर्ड कब पूरा होता है? बंद opportunity को और प्रेडिक्शन नहीं चाहिए।

आख़िरी जवाब भूलना आसान है। वह बेकार स्कोरिंग रोकता है, और बाद में प्रेडिक्शन की असली नतीजे से तुलना करने देता है।

उसके बाद आप Model Manager में प्रेडिक्शन पर नज़र रखते हैं। वहाँ आप usage देखते हैं, मॉडल एडिट करते हैं, accuracy जाँचते हैं और bulk में रिकॉर्ड स्कोर करते हैं।
