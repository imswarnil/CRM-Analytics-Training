---
title: बिना opportunity वाले accounts SAQL में मिलाएँ
description: किन account की कोई opportunity नहीं? left cogroup से account और opportunity मिलाएँ। बिना जोड़ी वाले account खाली वैल्यू दिखाते हैं।
lang: hi
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: मिलाएँ और कमी देखें
icon: unplug
permalink: "/hi/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: गायब चीज़ों के बारे में सवाल
- at: 40
  label: रेसिपी या क्वेरी?
- at: 77
  label: दो क्वेरी तैयार करें
- at: 134
  label: डेटासेट और फ़ील्ड नाम जाँचें
- at: 221
  label: left cogroup लिखें
- at: 262
  label: खाली वैल्यू पढ़ें
questions:
- q: बिना opportunity वाले account SAQL की जगह रेसिपी में कब ढूँढें?
  a: जब डेटासेट बहुत बड़े हों या कई डैशबोर्ड को जवाब चाहिए। रेसिपी उसे एक बार कैलकुलेट करती है, और डैशबोर्ड सिर्फ़ flag पर फ़िल्टर करता है।
- q: इस cogroup में account left में क्यों होने चाहिए?
  a: left cogroup पहली stream का हर ग्रुप रखता है। account वही हैं जो आप रखना चाहते हैं, मैच न होने पर भी।
snippets:
- title: हर account, उसके मैच के साथ
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'SAQL guide: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"मुझे बिना opportunity वाले सारे account दिखाओ" एक आम माँग है, और कठिन, क्योंकि आप ऐसे रिकॉर्ड माँगते हैं जो हैं ही नहीं। opportunity पर साधारण चार्ट उन्हें नहीं दिखा सकता।

आइडिया है दो लिस्ट मिलाकर कमी देखना:

1. डैशबोर्ड पर account पर एक क्वेरी और opportunity पर एक रखें, दोनों account name से।
2. SAQL में दोनों डेटासेट load करें।
3. `left` के साथ `cogroup` लगाएँ, ताकि हर account रहे, मैच के साथ या बिना।
4. दोनों तरफ़ से account name और एक count दिखाएँ।

डील वाले account के दोनों कॉलम में नाम है। बाकियों के दूसरे में null है। वही account आप ढूँढ रहे हैं।

चलाने से पहले नाम जाँचें। एक ऑर्ग में `opportunity` और `opportunities` दोनों हो सकते हैं, और account फ़ील्ड का नाम `Account.Name` या `AccountId.Name` हो सकता है।

करोड़ों रो हों, तो हर पेज लोड की जगह यह रेसिपी में करें।
