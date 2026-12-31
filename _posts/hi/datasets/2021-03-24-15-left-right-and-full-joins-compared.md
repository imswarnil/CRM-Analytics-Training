---
title: Left, right और full outer join की तुलना
nav: Left, right, full join
description: देखें कि left, right और full outer join में कौन से रिकॉर्ड रहते और कौन दोहराते हैं, हर बार वही चार opportunity और तीन case के साथ।
lang: hi
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/hi/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: Left join left वाली तरफ़ रखता है
- at: 1248
  label: मैच अब भी दोहराते हैं
- at: 1278
  label: दूसरी तरफ़ से right join
- at: 1310
  label: Full outer join सब रखता है
- at: 1351
  label: आपके चार्ट में अतिरिक्त काम
questions:
- q: left join और full outer join में क्या फ़र्क है?
  a: left join left की सारी रो और right की सिर्फ़ मिलती रो रखता है। full outer join right की वे रो भी रखता है जिनका कोई मैच नहीं।
- q: क्या left join left टेबल से ज़्यादा रो लौटा सकता है?
  a: हाँ। अगर left की key right की कई रो से मिले, तो left रो हर मैच के लिए एक बार दोहराती है।
links:
- title: 'Ateko: CRM Analytics में join की शुरुआती गाइड'
  url: https://cloudkettle.com/?p=17023
---
ये तीन join टाइप इस बात में अलग हैं कि वे कौन से बिना मैच वाले रिकॉर्ड रखते हैं। सैंपल पहले जैसा है: चार opportunity, तीन case, और सिर्फ़ account 1 दोनों तरफ़।

- **Left join**: चारों opportunity रहती हैं। account 1 वाली दो अपने दो case के कारण दो बार आती हैं, इसलिए छह रो मिलती हैं। बिना case वाली दो के case फ़ील्ड खाली हैं।
- **Right join**: तीनों case रहते हैं। पाँच रो मिलती हैं: चार जोड़ी और वह case जिसकी कोई opportunity नहीं।
- **Full outer join**: कुछ नहीं खोता। सात रो मिलती हैं: चार जोड़ी, बिना case की दो opportunity और बिना opportunity का एक case।

right join वही है जो दोनों इनपुट अदल-बदल करके left join। कई टीम सिर्फ़ left join इस्तेमाल करती हैं, क्योंकि उन्हें पढ़ना आसान है।

"सारे रिकॉर्ड रखता है" का मतलब "हर रिकॉर्ड एक बार रखता है" नहीं है। हर तरीके में account 1 की जोड़ियाँ दोहराती हैं, इसलिए amount का सादा जोड़ बहुत ज़्यादा है। चार्ट बनाने वाले को यह पता होना चाहिए।
