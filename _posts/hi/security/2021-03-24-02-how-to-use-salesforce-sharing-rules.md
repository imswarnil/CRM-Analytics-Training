---
title: डेटासेट पर Salesforce sharing rules कैसे लगाएँ
nav: Sharing inheritance
description: Sharing inheritance किसी ऑब्जेक्ट की Salesforce शेयरिंग को डेटासेट पर लागू करती है। जानें कि इसे कहाँ चालू करें, इसकी सीमाएँ और बैकअप क्यों चाहिए।
lang: hi
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: "/hi/security/how-to-use-salesforce-sharing-rules/"
video: bMAmFPI1qLY
start: 134.7
end: 280.3
moments:
- at: 134
  label: Setup में चालू करें
- at: 179
  label: डेटासेट पर सेट करें
- at: 209
  label: सीमाएँ जानें
- at: 236
  label: predicate से पहले इसे आज़माएँ
- at: 249
  label: दोनों साथ इस्तेमाल करें
questions:
- q: sharing inheritance वाले डेटासेट को फिर भी security predicate क्यों चाहिए?
  a: जिन यूज़र के पास बहुत ज़्यादा रिकॉर्ड का एक्सेस है, उन पर शेयरिंग लागू नहीं हो सकती। उनके लिए predicate फ़ैसला करता है, और default वैल्यू "false" कोई रो नहीं दिखाती।
- q: sharing inheritance चले, इसके लिए डेटासेट में क्या होना चाहिए?
  a: उस ऑब्जेक्ट की Id जिसकी शेयरिंग वह मानता है, जैसे Opportunity sharing source हो तो opportunity Id।
links:
- title: 'Salesforce: Analytics security guide (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
आपका Salesforce एडमिन पहले ही तय कर चुका है कि कौन सी opportunity कौन देख सकता है। Sharing inheritance से डेटासेट उन नियमों को मानता है, इसलिए आपको उन्हें दोबारा नहीं लिखना पड़ता।

इसे आप दो जगह चालू करते हैं:

1. Setup में **Analytics**, फिर **Settings** खोलें और **Inherit sharing from Salesforce** चुनें। नए ऑर्ग में यह पहले से चालू होता है।
2. डेटासेट एडिट करें और **sharing source** चुनें, जैसे Opportunity। उस ऑब्जेक्ट की Id डेटासेट में होनी चाहिए।

अगर आप डेटा सिंक इस्तेमाल करते हैं, तो **Connect** में उस ऑब्जेक्ट की शेयरिंग भी चालू करें।

यह हर केस में नहीं बैठता। सिर्फ़ कुछ ऑब्जेक्ट सपोर्ट होते हैं, और बहुत ज़्यादा रिकॉर्ड देख सकने वाले यूज़र कवर नहीं होते। वीडियो लगभग 3,000 रो बताता है, इसलिए मौजूदा लिमिट जाँचें। जॉब में थोड़ा ज़्यादा समय भी लगता है।

जो यूज़र कवर नहीं होते, उनके लिए security predicate काम करता है। शेयरिंग के साथ उसका default `false` है, यानी कोई रो नहीं। इसलिए मैनेजर को खाली डैशबोर्ड दिख सकता है जबकि उनकी टीम को डेटा दिखता है। उनके लिए असली predicate लिखें।
