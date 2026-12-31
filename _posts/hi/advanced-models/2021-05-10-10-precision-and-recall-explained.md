---
title: 'Accuracy, precision और recall: सही threshold कैसे सेट करें'
nav: Precision और recall
description: स्कोर threshold से ही हाँ या ना बनता है। जानें कि उसके साथ accuracy, precision और recall कैसे बदलते हैं, और आपके केस में कौन सा सही है।
lang: hi
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/hi/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: ध्यान देने वाले तीन मेट्रिक
- at: 156
  label: threshold स्कोर को हाँ या ना बनाता है
- at: 169
  label: confusion matrix
- at: 196
  label: 'Precision: पैसा बर्बाद न करें'
- at: 261
  label: 'Recall: कोई जीत न छूटे'
questions:
- q: precision को recall से ज़्यादा अहमियत कब देते हैं?
  a: जब गलत "हाँ" महँगी हो, जैसे महँगा गिफ़्ट या विज़िट। जब छूटी "हाँ" ज़्यादा बुरी हो, जैसे धोखाधड़ी या छोड़ने वाला ग्राहक, तो आप ऊँचा recall चाहते हैं।
- q: threshold बढ़ाने पर precision और recall का क्या होता है?
  a: recall घटता है या वही रहता है, क्योंकि कम रिकॉर्ड "हाँ" मार्क होते हैं। precision आम तौर पर बढ़ता है, क्योंकि सिर्फ़ सबसे पक्के बचते हैं।
- q: 95% accuracy बुरा नतीजा कैसे हो सकती है?
  a: अगर सिर्फ़ 5% ग्राहक छोड़ते हैं, तो हमेशा "रुकेगा" कहने वाला मॉडल 95% सही है और किसी को नहीं पकड़ता। कम वाले ग्रुप पर recall और precision भी देखें।
snippets:
- title: फ़ॉर्मूला
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: मॉडल को परखें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: मेरा मॉडल असल में कितना अच्छा है?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
मॉडल 0 और 1 के बीच स्कोर देता है। कार्रवाई के लिए आपको हाँ या ना चाहिए, इसलिए आप threshold चुनते हैं। उससे ऊपर सब "हाँ" है।

फिर confusion matrix चार केस गिनती है: सही हाँ, सही ना, गलत हाँ और गलत ना। इनसे तीन मेट्रिक निकलते हैं।

- **Accuracy** सारे जवाबों में सही जवाबों का हिस्सा है। उदाहरण में 0.56 का threshold लगभग 74% देता है।
- **Precision** पूछता है कि आपके "हाँ" जवाबों में से कितने सही थे। threshold बहुत ऊँचा रखें, तो लगभग हर चुनाव अच्छा है, पर आप सिर्फ़ पाँच डील चुनते हैं। यह महँगे campaign के लिए सही है।
- **Recall** पूछता है कि आपने कितनी असली जीत ढूँढीं। threshold कम रखें, तो लगभग सब पकड़ लेते हैं और फिर भी निराशाजनक डील छोड़ देते हैं।

कोई सेटिंग सबके लिए सबसे अच्छी नहीं। कमीशन पर काम करने वाली सेल्स टीम पाँच डील की लिस्ट नहीं मानेगी। चुनने से पहले पूछें कि क्या महँगा है, गलत हाँ या छूटी हाँ।

F1, F2 और F0.5 precision और recall को अलग वज़न के साथ एक नंबर में मिलाते हैं।
