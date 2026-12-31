---
title: campaign predict करें और सबसे अच्छा promotion ढूँढें
nav: Predict और सुधार
description: एक scenario डालें, प्रेडिक्शन को बार-दर-बार जाँचें, और Einstein Discovery को promotion की तुलना करने दें। baseline बार क्यों अनदेखा करें, यह भी जानें।
lang: hi
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: "/hi/statistics/how-to-find-the-best-promotion/"
video: o2_2j4X1KQI
start: 795.5
end: 1019.4
moments:
- at: 795
  label: एक scenario डालें
- at: 825
  label: प्रेडिक्शन और उसकी वजहें
- at: 891
  label: अपनी जानकारी से जाँचें
- at: 903
  label: कौन सा promotion बेहतर है?
- at: 941
  label: baseline बार क्या है
- at: 973
  label: ज़ीरो उम्र पर salary
questions:
- q: actionable variable क्या है?
  a: ऐसा कॉलम जिसे लोग बदल सकते हैं, जैसे promotion या discount। मॉडल उसकी दूसरी वैल्यू टेस्ट करता है और सबसे अच्छी सुझाता है। city जैसा कॉलम नतीजा समझा सकता है, पर उसे कोई बदल नहीं सकता।
- q: regression मॉडल का intercept क्या है?
  a: वह वैल्यू जो हर इनपुट ज़ीरो होने पर मिलती है। वह अक्सर असली डेटा के बाहर होती है, इसलिए अकेले उसका कोई बिज़नेस मतलब नहीं।
---
**predictions and improvements** खोलें और एक campaign बताएँ: मई, San Francisco, scarf, mail-in rebate, 10% off। जवाब करीब 806 units है।

कोई बिना वजह के नंबर पर भरोसा नहीं करता, इसलिए बार देखें। San Francisco में mail-in rebate करीब 294 units घटाते हैं। वहाँ मई कमज़ोर महीना है। उस शहर में scarf अच्छे बिकते हैं, और शहर आम तौर पर मज़बूत है। हर बात स्टोरी में पहले देखी बात से मेल खाती है, इसलिए प्रेडिक्शन भरोसे लायक है।

अब बताएँ कि कौन से कॉलम आप बदल सकते हैं। promotion चुनें, और टूल विकल्पों की तुलना करता है:

- mail-in: करीब 806
- display: करीब 1,765
- coupon: करीब 1,780

ये पुराने डेटा से अंदाज़े हैं। पहले बदलाव को छोटे campaign पर टेस्ट करें।

एक बार का नाम **baseline** है। वह फ़ॉर्मूले की शुरुआती वैल्यू है, average नहीं। उम्र और salary पर लाइन बैठाएँ तो वह कह सकती है कि नवजात 23,697 डॉलर कमाता है। यह डेटा से बहुत बाहर है और इसका कोई मतलब नहीं। यह बार छोड़ दें।
