---
title: Overfitting क्या है? मॉडल में कैसे पहचानें
nav: Overfitting
description: 'हर ट्रेनिंग पॉइंट पर बैठने वाला मॉडल नए डेटा पर फ़ेल हो सकता है। overfitting के दो संकेत जानें: बड़ी test error और बहुत बड़े coefficient।'
lang: hi
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: "/hi/statistics/what-is-overfitting/"
video: o2_2j4X1KQI
start: 389.5
end: 533.1
moments:
- at: 389
  label: सीखने को दस पॉइंट
- at: 406
  label: training और test में बाँटें
- at: 421
  label: हर पॉइंट से गुज़रती लाइन
- at: 459
  label: ज़ीरो error, फिर 235
- at: 473
  label: बहुत बड़े coefficient
questions:
- q: कैसे पता चलता है कि मॉडल overfit है?
  a: वह training डेटा पर बहुत अच्छा और न देखे डेटा पर साफ़ तौर पर खराब करता है। एक-दूसरे को काटते बहुत बड़े coefficient दूसरा संकेत हैं।
- q: overfitting कैसे घटाएँ?
  a: ज़्यादा रो लें, कमज़ोर कॉलम हटाएँ, आसान मॉडल लें, या बड़े coefficient पर penalty लगाएँ। हर बदलाव न देखे डेटा पर जाँचें।
links:
- title: 'Einstein Discovery: मेरा मॉडल असल में कितना अच्छा है?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
साफ़ ट्रेंड वाले दस पॉइंट लें। पाँच से मॉडल बनाएँ और पाँच टेस्ट के लिए रखें।

मॉडल को काफ़ी आज़ादी दें, तो वह हर training पॉइंट से गुज़रती curve खींचता है। training error ज़ीरो है, जो बढ़िया लगता है। बाकी पाँच पॉइंट पर वर्ग-error 235 है। curve ने ठीक पॉइंट रट लिए और ट्रेंड चूक गया। यही overfitting है।

दो संकेत हैं:

1. **training और test error में बड़ा अंतर।** मॉडल को हमेशा उस डेटा पर परखें जिससे उसने नहीं सीखा।
2. **बहुत बड़े coefficient।** यहाँ नतीजे करीब -7.5 से +5 के बीच हैं, पर coefficient -39 से +19 तक जाते हैं। मॉडल हर पॉइंट पर बैठने को बड़े नंबर जोड़ता और फिर घटाता है।

दूसरा संकेत काम का है। अगर बड़े coefficient overfitting के साथ आते हैं, तो आप मॉडल को उन्हें बड़ा करने की सज़ा दे सकते हैं। ridge regression का यही आइडिया है।

रोज़ के काम में झटपट जाँच: मॉडल लगभग perfect लगे, तो पहले शक करें और बाद में खुश हों।
