---
title: 'R² और MAE: क्या यह सेल्स मॉडल काफ़ी अच्छा है?'
nav: R² और MAE परखें
description: 129 की average गलती एक स्टोर के लिए ठीक और दूसरे के लिए बेकार हो सकती है। R², MAE और रो के sample पढ़ें, फिर अगले वर्ज़न का maximum रखें।
lang: hi
section: stories
number: 15
slug: is-this-model-good-enough
icon: gauge
permalink: "/hi/stories/is-this-model-good-enough/"
video: N1Z7GYS16Ug
start: 1050.6
end: 1397.1
moments:
- at: 1050
  label: पहली जाँच के रूप में R²
- at: 1126
  label: 'MAE: 129 पीस ऊपर या नीचे'
- at: 1199
  label: बड़े स्टोर के लिए अच्छा, छोटे के लिए खराब
- at: 1236
  label: मिलते नतीजों वाले चार रन
- at: 1291
  label: Predicted बनाम असली रो
- at: 1317
  label: 1,100 का maximum रखें
questions:
- q: एक मॉडल का MAE 129 है। क्या यह अच्छा है?
  a: आउटकम का आम साइज़ जाने बिना नहीं बता सकते। 1,300 पीस बेचने वाले स्टोर के लिए यह करीब 10% है और 100 बेचने वाले के लिए 100% से ज़्यादा।
- q: metrics पहले से हों, तो अकेली रो क्यों देखें?
  a: metrics सारी रो के average हैं। अकेली रो दिखाती हैं कि मॉडल कहाँ फ़ेल होता है, जैसे हमेशा एक शहर में या बहुत बड़ी वैल्यू में।
links:
- title: 'Trailhead: मॉडल को परखें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: मैं अपने मॉडल की क्वालिटी कैसे आँकूँ?
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
पहले वर्ज़न का R² करीब 0.76 है। यह अच्छा दिखता है, पर एक नंबर काफ़ी नहीं।

**MAE** यानी mean absolute error: प्रेडिक्शन असली वैल्यू से औसतन कितना दूर है। यहाँ वह 129 पीस है। इसे अपने नंबर के साइज़ से मिलाएँ। ज़्यादातर स्टोर दिन में 0 से 600 बेचते हैं, इसलिए यह 20% या ज़्यादा की गलती है। 1,300 बेचने वाले स्टोर के लिए यह चल सकती है। 100 बेचने वाले के लिए प्रेडिक्शन बेकार है।

**Cross-validation** ट्रेनिंग को डेटा के अलग हिस्सों पर चार बार दोहराता है। नतीजे करीब हैं, इसलिए मॉडल किसी खुशकिस्मत split पर निर्भर नहीं।

**Prediction examination** रो का एक sample दिखाता है। एक की असली वैल्यू 206 और प्रेडिक्शन 353 है। कुछ पर क्लिक करें और pattern ढूँढें।

इस मॉडल पर काम चाहिए। पहला आइडिया है daily quantity का 1,100 maximum रखना और दोबारा चलाना। नतीजा आप थोड़ी देर में देखेंगे।
