---
title: What-if प्रेडिक्शन, मॉडल metrics और alert
nav: What-if और मॉडल क्वालिटी
description: what-if प्रेडिक्शन से एक यात्री टेस्ट करें, metrics पेज देखें, और तय करें कि टूल दो फ़ील्ड को लगभग एक कहे तो क्या करें।
lang: hi
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: "/hi/einstein-discovery/how-to-try-what-if-predictions/"
video: ihmdSFf7-6Y
start: 1015.9
end: 1248.0
moments:
- at: 1015
  label: एक यात्री आज़माएँ
- at: 1041
  label: प्रेडिक्शन और सुधार
- at: 1066
  label: metrics पेज
- at: 1117
  label: Coefficient और threshold
- at: 1173
  label: class और fare एक जैसे लगते हैं
- at: 1224
  label: दोनों वर्ज़न टेस्ट करें
questions:
- q: Einstein Discovery में what-if analysis क्या है?
  a: आप एक काल्पनिक रिकॉर्ड की वैल्यू डालते हैं और predicted आउटकम, वजहें और संभावित सुधार देखते हैं। यह जाँचने का झटपट तरीका है कि मॉडल समझ में आता है या नहीं।
- q: दो इनपुट फ़ील्ड बहुत जुड़े हैं। कैसे तय करेंगे कि कौन सा रखें?
  a: बिज़नेस से पूछें कि क्या वे सच में हमेशा साथ चलते हैं। फिर हर एक के साथ एक मॉडल बनाएँ और क्वालिटी की तुलना करें। नतीजे करीब हों तो वह रखें जो समझाना आसान हो।
links:
- title: 'Trailhead: मॉडल को परखें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
मॉडल पर भरोसा करने से पहले उसे तीन तरह से टेस्ट करें।

**1. एक मामला आज़माएँ।** predictions पेज पर एक यात्री डालें: 28 साल, second class, साथ कोई रिश्तेदार नहीं। मॉडल को लगता है यह व्यक्ति मरेगा, और वह दिखाता है कि क्या बदलने से फ़र्क पड़ेगा, जैसे अलग fare।

**2. क्वालिटी देखें।** आउटकम yes या no है, इसलिए आपको AUC, confusion matrix और खिसकाने लायक threshold दिखता है। रो का एक sample predicted और असली नतीजे साथ दिखाता है। पूरे डेटा की metrics से फ़ैसला करें।

**3. recommended updates पढ़ें।** यहाँ टूल कहता है कि class और fare लगभग एक हैं। क्या यह हमेशा सच है? हो सकता है कुछ first class टिकट discount पर बिकी हों। डेटा अकेले नहीं बता सकता, पर टिकट बेचने वाले बता सकते थे।

कोई न जाने, तो एक फ़ील्ड के बिना वर्ज़न बनाएँ और तुलना करें। किसी मैसेज के सुझाने भर से फ़ील्ड न हटाएँ।
