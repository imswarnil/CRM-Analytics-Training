---
title: 'SAQL क्वेरी की बनावट: load, group, foreach, limit'
description: 'SAQL क्वेरी लाइन-दर-लाइन पढ़ें: डेटासेट load करें, जल्दी filter करें, group करें, foreach से कॉलम बनाएँ, फिर sort, offset और limit करें।'
lang: hi
section: saql
number: 2
slug: how-to-read-a-query
nav: क्वेरी पढ़ें
icon: list-ordered
permalink: "/hi/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157.3
end: 337.1
moments:
- at: 157
  label: SAQL किस काम का है
- at: 181
  label: 'load: डेटासेट चुनें'
- at: 211
  label: 'group: कई रो से कुछ रो'
- at: 225
  label: 'foreach: हर ग्रुप की एक लाइन'
- at: 240
  label: पहले फ़िल्टर करें या बाद में
- at: 267
  label: 'offset: रो छोड़ें'
- at: 311
  label: क्वेरी कहाँ मिलेगी
questions:
- q: foreach statement क्या करता है?
  a: वह नतीजे के कॉलम तय करता है। हर रो या ग्रुप के लिए वह आपके लिखे फ़ील्ड बनाता है, as के बाद नाम के साथ। इस स्टेप को projection कहते हैं।
- q: foreach से पहले और बाद के फ़िल्टर में क्या फ़र्क है?
  a: foreach से पहले वह कैलकुलेशन से पहले डेटासेट की रो हटाता है, जो तेज़ भी है। foreach के बाद वह तैयार रो हटाता है और कैलकुलेट किए कॉलम, जैसे जोड़, इस्तेमाल कर सकता है।
- q: limit statement के बिना SAQL क्वेरी कितनी रो लौटाती है?
  a: 10,000 तक। डिज़ाइनर में बनी क्वेरी के टेक्स्ट में आम तौर पर 2,000 की limit होती है।
snippets:
- title: सारे आम हिस्से क्रम में
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'SAQL guide: अपनी पहली क्वेरी लिखें'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL क्वेरी ऊपर से नीचे पढ़ें। हर लाइन रो का एक सेट लेती है, उसे बदलती है और नाम देती है। वह नाम अक्सर हर लाइन पर `q` होता है, पर कुछ भी हो सकता है।

1. **load** डेटासेट खोलता है।
2. **filter** ज़रूरी रो रखता है। यह जल्दी करें, क्योंकि कम रो हर अगला स्टेप तेज़ करती हैं।
3. **group** रो को साथ रखता है, जैसे हर division का एक ग्रुप।
4. **foreach** आउटपुट बनाता है: हर ग्रुप की एक रो, आपके नाम दिए कॉलम के साथ।
5. **order** सॉर्ट करता है।
6. **offset** रो छोड़ता है। इसकी ज़रूरत कम पड़ती है, पर "टॉप दस के बाद का सब" के लिए काम का है।
7. **limit** तय संख्या की रो पर रुकता है।

फ़िल्टर `foreach` के बाद भी आ सकता है। तब वह तैयार नतीजों पर चलता है, जैसे सिर्फ़ दस लाख से ऊपर वाले division।

अपने ऑर्ग में देखने को कोई भी चार्ट बनाएँ और लेंस को SAQL mode में बदलें। चार्ट पर एक चीज़ बदलें और देखें कि कौन सी लाइन बदली।
