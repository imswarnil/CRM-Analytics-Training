---
title: खराब promotion का असर positive क्यों दिखता है
nav: plus और minus बार
description: हरे बार का मतलब हो सकता है कि आपने कोई खराब चीज़ कम बार की। tooltip के coefficient से plus, minus और unexplained बार सही पढ़ें।
lang: hi
section: statistics
number: 10
slug: why-a-bad-promotion-looks-positive
icon: diff
permalink: "/hi/statistics/why-a-bad-promotion-looks-positive/"
video: o2_2j4X1KQI
start: 157.1
end: 278.8
moments:
- at: 157
  label: Mail-in rebate +40 दिखाते हैं
- at: 166
  label: साल का 57%, November का 9%
- at: 190
  label: बार पढ़ने के चार तरीके
- at: 215
  label: global असर और November असर
- at: 228
  label: unexplained बार
questions:
- q: किसी factor का coefficient negative पर बार positive है। समझाएँ।
  a: factor नतीजे को नुकसान करता है, पर इस ग्रुप में सामान्य से कम बार हुआ। खराब चीज़ कम होने से ग्रुप का average बढ़ता है।
- q: waterfall बार के पीछे चार मामले कौन से हैं?
  a: अच्छी चीज़ ज़्यादा बार, अच्छी चीज़ कम बार, खराब चीज़ ज़्यादा बार, खराब चीज़ कम बार। पहला और आख़िरी नतीजा बढ़ाते हैं, बाकी दो घटाते हैं।
---
ग्राहकों को mail-in rebate पसंद नहीं। फिर भी November का चार्ट उनके लिए +40 units का बार दिखाता है। क्या मॉडल गलत है?

नहीं। tooltip देखें: coefficient negative है, यानी मॉडल जानता है कि ये rebate सेल्स घटाते हैं। अब हिस्से पढ़ें। वे सारी रो के 57% में हैं, पर November की रो के सिर्फ़ 9% में। आपने खराब चीज़ कम की, और उससे average बढ़ा।

तो बार दो तथ्य मिलाता है: factor मदद करता है या नुकसान, और वह सामान्य से ज़्यादा हुआ या कम? plus अच्छी चीज़ ज़्यादा होना हो सकता है, या खराब चीज़ कम होना। किसी को उसे और करने को कहने से पहले coefficient हमेशा जाँचें।

display और coupon इस चार्ट में दो बार आते हैं। एक बार आम असर के लिए, एक बार November के अतिरिक्त असर के लिए।

आख़िरी बार **unexplained** है। चार्ट असली average से शुरू और खत्म होता है, पर बीच का हिस्सा मॉडल से आता है। छोटा अंतर यहाँ जाता है। ठीक ज़ीरो का अंतर संदिग्ध होगा।
