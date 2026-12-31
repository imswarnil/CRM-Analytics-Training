---
title: Ridge regression क्या है? whack-a-mole उदाहरण
nav: Ridge regression
description: ridge regression coefficient को नीचे दबाता है ताकि कमज़ोर signal मिट जाएँ। देखें lambda क्या करता है, और बहुत छोटा या बड़ा होने पर क्या बिगड़ता है।
lang: hi
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/hi/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: मज़बूत और कमज़ोर mole
- at: 554
  label: 'बिना हथौड़े: साधारण regression'
- at: 568
  label: ज़ोर से मारें, error गिरती है
- at: 592
  label: 'बहुत ज़ोर से: underfitting'
- at: 623
  label: सबसे अच्छा lambda ढूँढें
questions:
- q: ridge regression में lambda क्या है?
  a: बड़े coefficient पर penalty की ताकत। 0 पर साधारण regression है। वह बढ़े, तो coefficient ज़ीरो की ओर सिकुड़ते हैं।
- q: ridge, lasso से कैसे अलग है?
  a: ridge coefficient छोटे करता है पर आम तौर पर हर कॉलम रखता है। lasso कुछ को ठीक ज़ीरो कर सकता है, इसलिए कॉलम चुनता भी है।
links:
- title: 'Trailhead: मॉडल बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
उस arcade game को सोचें जहाँ आप हथौड़े से mole मारते हैं। मॉडल का हर कॉलम एक mole है। मज़बूत mole असली signal रखता है। कमज़ोर सिर्फ़ शोर है।

साधारण regression कोई हथौड़ा नहीं लेता, इसलिए हर mole खड़ा रहता है, और उदाहरण में test error 235 है। ridge regression सबको मारता है। मज़बूत खड़े रहते हैं और कमज़ोर दब जाते हैं।

हथौड़े के साइज़ को **lambda** कहते हैं।

- छोटा lambda भी error काफ़ी घटा देता है।
- बड़ा वाला coefficient को सामान्य साइज़ पर लाता है।
- बहुत बड़ा सब कुछ सपाट कर देता है। तब मॉडल आपके कॉलम को अनदेखा करता है, जिसे underfitting कहते हैं।

सबसे अच्छी वैल्यू बीच में कहीं है। कई वैल्यू आज़माएँ, हर एक की test error plot करें, और सबसे निचला पॉइंट लें। इस उदाहरण में वह 0.844 है।

Einstein Discovery में आप lambda सेट नहीं करते। वह आपके लिए चुना जाता है। अब मॉडल सेटिंग में दूसरा algorithm भी चुन सकते हैं, पर regression अब भी यूज़र को समझाने में सबसे आसान है।
