---
title: Einstein Discovery मॉडल की पहली स्क्रीन पढ़ें
nav: पहली नतीजा स्क्रीन
description: 'पहले नतीजों का मतलब: रो की संख्या, average, हर कॉलम का correlation, और छूट रही सेल्स का संकेत देने वाला city चार्ट।'
lang: hi
section: stories
number: 6
slug: how-to-read-the-first-screen
icon: book-open
permalink: "/hi/stories/how-to-read-the-first-screen/"
video: bUjPTIyI0cA
start: 8.9
end: 343.0
moments:
- at: 8
  label: लक्ष्य, रो और average
- at: 41
  label: correlation नंबर क्या कहता है
- at: 117
  label: हर रन एक वर्ज़न है
- at: 143
  label: शहर, रो की गिनती के क्रम में
- at: 195
  label: average से ऊपर, नीचे या पास
- at: 256
  label: '"Worsened by": पीछा करने लायक संकेत'
questions:
- q: एक कॉलम का आउटकम से ऊँचा correlation है। आप क्या नतीजा निकाल सकते हैं?
  a: कि कॉलम जानना आउटकम का अंदाज़ा लगाने में मदद करता है। यह नहीं कहता कि कॉलम उसकी वजह है।
- q: अच्छे नतीजे के बगल में "may have been worsened by" का क्या मतलब है?
  a: ग्रुप पहले से अच्छा करता है, पर एक factor उसका average नीचे खींचता है। वह factor बदला जा सके, तो ग्रुप और बेहतर कर सकता है।
links:
- title: 'Trailhead: मॉडल को परखें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
पेज का ऊपरी हिस्सा बुनियादी बातें दोहराता है: लक्ष्य, रो की संख्या और average daily quantity। इन्हें पहले जाँचें। रो की गिनती गलत हो, तो डेटासेट गलत है।

नीचे इनपुट कॉलम की लिस्ट उनके correlation के साथ है। इसे अंदाज़े के खेल की तरह पढ़ें। कोई आपको सिर्फ़ शहर बताए, तो आप सेल्स का काफ़ी अच्छा अंदाज़ा लगा सकते हैं। महीना थोड़ी मदद करता है। item और discount लगभग नहीं।

पहला चार्ट सबसे मज़बूत कॉलम, city, दिखाता है। बार ऊँचाई से नहीं, रो की संख्या के क्रम में हैं। रंगीन बार कुल average से साफ़ अलग हैं। ग्रे वाले, जैसे New York, उसके करीब हैं।

चार्ट के बगल का टेक्स्ट बार से ज़्यादा काम का है। San Francisco average से करीब 464 ज़्यादा बेचता है, फिर भी टेक्स्ट कहता है कि बिना discount वाली रो उसे नीचे खींचती हैं। Boston पर mail-in के बारे में ऐसा ही नोट है।

यानी सबसे अच्छे शहर और बेच सकते थे। टीम के लिए यह अक्सर नई खबर होती है।
