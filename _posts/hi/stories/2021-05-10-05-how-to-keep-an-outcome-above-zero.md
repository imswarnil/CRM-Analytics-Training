---
title: मॉडल को बताएँ कि आउटकम negative नहीं हो सकता
nav: लक्ष्य ज़ीरो से ऊपर
description: quantity का मॉडल बनाते समय बताएँ कि नंबर ज़ीरो या ज़्यादा है। setup स्क्रीन के दूसरे विकल्प देखें और कौन सा कब मायने रखता है।
lang: hi
section: stories
number: 5
slug: how-to-keep-an-outcome-above-zero
icon: goal
permalink: "/hi/stories/how-to-keep-an-outcome-above-zero/"
video: yys0c9zPyj4
start: 1009.5
end: 1129.4
moments:
- at: 1009
  label: आउटकम और दिशा चुनें
- at: 1023
  label: क्या नंबर ज़ीरो या ज़्यादा है?
- at: 1068
  label: negative प्रेडिक्शन को ना कहें
- at: 1082
  label: सिर्फ़ इनसाइट या सब
- at: 1096
  label: कॉलम टूल को चुनने दें
questions:
- q: मॉडल को क्यों बताएँ कि आउटकम कभी negative नहीं?
  a: इसके बिना मॉडल minus 20 पीस जैसी वैल्यू predict कर सकता है, जिनका कोई मतलब नहीं। यह सेटिंग उसे गिनती के लायक regression लगवाती है।
- q: negative प्रेडिक्शन कब सही है?
  a: जब असली वैल्यू ज़ीरो से नीचे जा सके, जैसे profit, margin या ग्राहकों में net change। तब आउटकम को ज़ीरो या ज़्यादा तक सीमित नहीं करना चाहिए।
links:
- title: 'Trailhead: मॉडल बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
पहली setup स्क्रीन पूछती है कि आप क्या बेहतर करना चाहते हैं और किस दिशा में। यहाँ वह daily quantity है, जितनी ऊँची हो सके।

आगे एक छोटा सवाल आता है जिसका असली असर है: क्या वैल्यू ज़ीरो से नीचे हो सकती है? स्टोर minus 40 hats नहीं बेच सकता, और इस डेटा में return नहीं हैं। इसलिए ज़ीरो या ज़्यादा वाले नंबर का विकल्प चुनें। तब मॉडल कभी असंभव नतीजा नहीं सुझाता।

दो और चुनाव आते हैं:

- **सिर्फ़ इनसाइट, या इनसाइट और प्रेडिक्शन।** लाखों रो हों, तो प्रेडिक्शन के बिना झटपट पहला रन इंतज़ार बचाता है। इस डेटासेट में छह कॉलम हैं, इसलिए सब चलाएँ।
- **कॉलम automatic या manual।** automatic अच्छी शुरुआत है, और बाद में चुनाव बदल सकते हैं।

Salesforce अब story की जगह model शब्द लेता है, इसलिए आज आप डेटासेट पर **Create Model** दबाते हैं। कुछ स्क्रीन वीडियो से अलग दिखती हैं, पर लक्ष्य और कॉलम का चुनाव अब भी है।
