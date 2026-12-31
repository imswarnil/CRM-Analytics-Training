---
title: 'लुकअप या left join: कौन सा लगाएँ?'
nav: लुकअप या left join
description: लुकअप कभी रो नहीं बढ़ाता; left join बढ़ा सकता है। जानें कि दोनों कब एक नतीजा देते हैं और left-right अदलने पर क्या होता है।
lang: hi
section: datasets
number: 16
slug: lookup-or-left-join
icon: git-compare
permalink: "/hi/datasets/lookup-or-left-join/"
video: y75FIZalPHU
start: 1370.5
end: 1628.9
moments:
- at: 1370
  label: opportunity से cases पर लुकअप
- at: 1402
  label: दूसरा case गायब है
- at: 1468
  label: left join कब वही नतीजा देता है
- at: 1542
  label: दोनों तरफ़ अदलें
- at: 1608
  label: अपना left और right जानें
questions:
- q: रेसिपी में लुकअप और left join में क्या फ़र्क है?
  a: दोनों left की सारी रो रखते हैं। लुकअप हर रो में ज़्यादा से ज़्यादा एक मैच जोड़ता है, इसलिए रो की गिनती वही रहती है। left join हर मैच लौटाता है और रो दोहरा सकता है।
- q: लुकअप और left join कब एक ही नतीजा देते हैं?
  a: जब right तरफ़ key unique हो। जैसे हर opportunity का एक account है, इसलिए दोनों हर opportunity की एक रो लौटाते हैं।
- q: कैसे जाँचेंगे कि join ने रो नहीं दोहराईं?
  a: उससे पहले और बाद की रो की गिनती मिलाएँ, या नए डेटासेट में रो की गिनती को ID की unique गिनती से मिलाएँ।
---
लुकअप और left join दोनों left की हर रो रखते हैं। वे तब अलग होते हैं जब right तरफ़ एक से ज़्यादा मैच हों।

opportunity से cases पर **लुकअप** चार opportunity के लिए चार रो देता है। हर एक को ज़्यादा से ज़्यादा एक case मिलता है। account का दूसरा case छूट जाता है, और यह न मानें कि कोई तय case ही चुना जाएगा। आपके amount सही हैं, पर case अधूरे।

**left join** सारे case लौटाता है और जगह बनाने को opportunity दोहराता है।

अगर right तरफ़ हर key का एक मैच हो, तो दोनों एक जैसे हैं। opportunity से account ऐसा ही है। उल्टा करें, account left में, तो left join कई opportunity वाले हर account को दोहराता है। अब accounts गिनने पर संख्या बहुत ज़्यादा आती है।

parent के फ़ील्ड जोड़ने के लिए लुकअप चुनें। अगर parent key उतनी unique न निकले जितनी आपने सोची, तो लुकअप फिर भी आपकी रो गिनती बचाता है, left join नहीं।

किसी भी join से पहले बताएँ कि हर तरफ़ एक रो का क्या मतलब है।
