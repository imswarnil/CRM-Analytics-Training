---
title: Einstein Discovery में K-fold cross-validation
nav: Cross-validation
description: एक test split किस्मत से गलत मॉडल चुन सकता है। देखें cross-validation हर रो को training और testing में कैसे लगाता है और ईमानदार error देता है।
lang: hi
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/hi/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: training और test डेटा अदलें
- at: 676
  label: एक split की कमज़ोरी
- at: 702
  label: दो आधे, दो सबसे अच्छी वैल्यू
- at: 728
  label: average लें, फिर सारी रो
- at: 756
  label: error का ईमानदार अंदाज़ा
- at: 782
  label: Einstein Discovery में चार fold
questions:
- q: k-fold cross-validation क्या करता है?
  a: वह डेटा को k हिस्सों में काटता है। हर हिस्सा एक बार test सेट होता है जबकि मॉडल बाकी से सीखता है, और नतीजों का average लिया जाता है।
- q: Einstein Discovery कितने fold लेता है?
  a: चार। हर fold में करीब 25% रो होती हैं, और metrics पेज हर fold का नतीजा दिखाता है।
- q: एक fold बाकियों से बहुत खराब है। इसका क्या मतलब हो सकता है?
  a: मॉडल stable नहीं है। डेटा बहुत छोटा हो सकता है, या रो का एक ग्रुप बाकी से बहुत अलग।
links:
- title: 'Einstein Discovery: मेरा मॉडल असल में कितना अच्छा है?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
पहले टेस्ट पर सबसे अच्छा lambda 0.844 था। अब दोनों आधे अदलें: पुराने test पॉइंट पर train करें और पुराने training पॉइंट पर test। अलग lambda जीतता है। यानी एक split में आपका सबसे अच्छा मॉडल किस्मत पर निर्भर है।

cross-validation यह हल करता है:

1. डेटा को बराबर हिस्सों में काटें।
2. एक हिस्सा testing के लिए रखें और बाकी पर train करें।
3. हर हिस्सा एक बार test होने तक दोहराएँ।
4. सबसे अच्छे average वाली सेटिंग लें।
5. अंतिम मॉडल सारी रो पर बनाएँ।

कोई रो बर्बाद नहीं होती, क्योंकि आख़िर में हर एक training में लगती है।

आपको ज़्यादा ईमानदार error भी मिलती है। जिन रो से सीखा उन पर नापें, तो अंतिम मॉडल की mean squared error 1.58 है। अलग रखी रो पर नापें, तो 2.68। दूसरा नंबर वह है जो यूज़र को बताएँ।

उदाहरण दो हिस्से लेता है। Einstein Discovery चार लेता है। इससे overfitting का खतरा काफ़ी घटता है, पर कॉलम में पहले से जवाब हो तो यह मदद नहीं कर सकता।
