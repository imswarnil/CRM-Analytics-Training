---
title: 'Daily sales use case: प्रेडिक्शन क्या करे?'
nav: Daily sales use case
description: 'पहले अंतिम नतीजा देखें: स्टोर मैनेजर प्लान की बिक्री डालता है और predicted quantity, वजहें, और ज़्यादा बेचने वाला बदलाव पाता है।'
lang: hi
section: stories
number: 2
slug: what-should-a-prediction-do
icon: shopping-cart
permalink: "/hi/stories/what-should-a-prediction-do/"
video: yys0c9zPyj4
start: 184.1
end: 450.1
moments:
- at: 184
  label: Daily Sales ऑब्जेक्ट
- at: 212
  label: एक रिकॉर्ड क्या कहता है
- at: 239
  label: मैनेजर मई का प्लान करता है
- at: 293
  label: Predicted quantity और वजहें
- at: 333
  label: discount बदलें और सेव करें
- at: 396
  label: लक्ष्य और मेज़र
questions:
- q: मॉडल ट्रेन करने से पहले end user की स्क्रीन क्यों डिज़ाइन करें?
  a: वह बताती है कि क्या predict करना है, किस रिकॉर्ड के लिए और किस पल। वह यह भी दिखाती है कि यूज़र कौन से फ़ील्ड सच में बदल सकता है, और वे ट्रेनिंग डेटा में होने चाहिए।
- q: जिन रिकॉर्ड पर ट्रेन करते हैं और जिन्हें स्कोर करते हैं, उनमें क्या फ़र्क है?
  a: ट्रेनिंग रिकॉर्ड पूरे हो चुके हैं, इसलिए उनका नतीजा पता है। स्कोर होने वाले अब भी खुले हैं, और मॉडल पहले से भरे फ़ील्ड से नतीजे का अंदाज़ा लगाता है।
links:
- title: 'Trailhead: Einstein Discovery को जानें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
उदाहरण Daily Sales नाम का custom ऑब्जेक्ट लेता है। हर रिकॉर्ड में महीना, शहर, प्रोडक्ट, promotion, discount और बिकी quantity है। ये पूरी हो चुकी बिक्री हैं, इसलिए नतीजा पता है।

अब Boston की एक स्टोर मैनेजर सोचें जो मई के लिए hats प्लान करती है। वह बिना quantity का रिकॉर्ड बनाती है, क्योंकि वह अभी किसी को पता नहीं। पेज का card तीन चीज़ें दिखाता है:

- मॉडल की अपेक्षित quantity
- उस नंबर की मुख्य वजहें
- उसे बढ़ाने वाला एक बदलाव, जैसे 5% discount

वह discount बदलती है, सेव करती है, और उसके पास प्लान है।

वहाँ पहुँचने को एक साफ़ लक्ष्य चाहिए। यहाँ वह ज़्यादा पीस बेचना है, इसलिए मेज़र daily quantity है और आप उसे जितना हो सके ऊँचा चाहते हैं। पैसा और मुनाफ़ा जान-बूझकर बाहर रखे हैं।

कोई डेटा छूने से पहले इसे लिख लें। कई प्रोजेक्ट इसलिए बिगड़ते हैं कि टीम पहले मॉडल ट्रेन करती है और बाद में पूछती है कि इसे कौन इस्तेमाल करेगा।
