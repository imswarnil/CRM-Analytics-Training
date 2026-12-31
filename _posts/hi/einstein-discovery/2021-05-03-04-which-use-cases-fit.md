---
title: 'नंबर या yes/no: कौन से use case Einstein Discovery के लायक'
nav: नंबर या yes/no
description: Einstein Discovery एक नंबर या दो में से एक नतीजा predict करता है। industry के हिसाब से उदाहरण देखें और बिज़नेस समस्या को metric बनाना सीखें।
lang: hi
section: einstein-discovery
number: 4
slug: which-use-cases-fit
icon: binary
permalink: "/hi/einstein-discovery/which-use-cases-fit/"
video: R1xLX3gdl0Q
start: 879.3
end: 1149.9
moments:
- at: 879
  label: नतीजे के दो मुख्य प्रकार
- at: 921
  label: टूल प्रकार पहचान लेता है
- at: 975
  label: हर प्रकार कैसा दिखता है
- at: 1023
  label: उदाहरण के बिज़नेस सवाल
- at: 1084
  label: समस्या से metric तक
- at: 1117
  label: industry के हिसाब से use case
questions:
- q: नंबर के लिए Einstein Discovery default में कौन सी regression लगाता है, और yes या no के लिए कौन सी?
  a: नंबर के लिए linear regression और yes या no नतीजे के लिए logistic regression। वह आउटकम कॉलम के टाइप से तय करता है।
- q: क्या Einstein Discovery दो से ज़्यादा category predict कर सकता है?
  a: हाँ, आज कर सकता है। multiclass मॉडल दो से ज़्यादा वैल्यू वाले टेक्स्ट नतीजे को सँभालता है। 2021 में वह नंबर और दो-वैल्यू वाले नतीजों तक सीमित था।
- q: एक मैनेजर कहता है "हम पैसा खो रहे हैं"। इसे प्रेडिक्शन प्रोजेक्ट कैसे बनाएँगे?
  a: एक ऐसा metric ढूँढें जो हर रिकॉर्ड पर मापा जा सके और जिस पर लोगों का असर हो, जैसे हर डील का discount या close होने के दिन। फिर तय करें कि उसे maximize करें या minimize।
links:
- title: 'Trailhead: Einstein Discovery को जानें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
पहले वह चीज़ देखें जिसे आप predict करना चाहते हैं। उसका टाइप तरीका तय करता है।

**एक नंबर।** यह डील कितना revenue लाएगी? close होने तक कितने दिन? Einstein Discovery यहाँ linear regression लगाता है।

**दो में से एक नतीजा।** क्या यह ग्राहक छोड़ेगा? क्या यह lead convert होगा? यहाँ वह logistic regression लगाता है। तरीका आप खुद नहीं चुनते; टूल आउटकम कॉलम देखकर चुनता है।

यह वीडियो बनने के बाद Salesforce ने तीसरा प्रकार जोड़ा है: दो से ज़्यादा संभावित वैल्यू वाला टेक्स्ट नतीजा।

असली प्रोजेक्ट साफ़-सुथरे कॉलम से शुरू नहीं होते। वे शिकायत से शुरू होते हैं, जैसे "हम बहुत धीमे हैं" या "ग्राहक जा रहे हैं"। आपका काम उसे एक ऐसे metric में बदलना है जो ऊपर या नीचे जा सके:

1. शिकायत लिख लें।
2. पूछें कि बिज़नेस सुधार को कैसे मापेगा।
3. जाँचें कि यह वैल्यू हर रिकॉर्ड के लिए मौजूद है।

आम गलती है लक्ष्य को धुँधला रखना।
