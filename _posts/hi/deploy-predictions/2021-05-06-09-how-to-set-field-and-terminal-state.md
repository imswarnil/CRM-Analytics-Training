---
title: Prediction field, terminal state और actionable वेरिएबल
nav: फ़ील्ड और end state
description: 'wizard के आख़िरी स्टेप: स्कोर को फ़ील्ड में रखें, बताएँ कि रिकॉर्ड कब पूरा हुआ, segment सेट करें और यूज़र के बदलने लायक फ़ील्ड चुनें।'
lang: hi
section: deploy-predictions
number: 9
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: "/hi/deploy-predictions/how-to-set-field-and-terminal-state/"
video: yS1hQtdjGr4
start: 1702.1
end: 1917.0
moments:
- at: 1702
  label: स्कोर के लिए फ़ील्ड बनाएँ
- at: 1746
  label: बताएँ कि रिकॉर्ड कब पूरा हुआ
- at: 1771
  label: 'यहाँ: quantity भर दी गई है'
- at: 1795
  label: 'डील के लिए: closed'
- at: 1819
  label: हर मॉडल का एक segment
- at: 1857
  label: जो फ़ील्ड यूज़र बदल सकते हैं
questions:
- q: पेज पहले से प्रेडिक्शन दिखाता है, तो उसे फ़ील्ड में क्यों रखें?
  a: रिपोर्ट, list view और automation को रखी हुई वैल्यू चाहिए। बाद में प्रेडिक्शन की असली नतीजे से तुलना के लिए भी वह चाहिए।
- q: case resolution time के प्रेडिक्शन के लिए क्या terminal state रखेंगे?
  a: case बंद है। उसके बाद असली समय पता है, इसलिए predict करने को कुछ नहीं और दोनों वैल्यू की तुलना हो सकती है।
---
wizard में चार चुनाव बाकी हैं।

**prediction field।** यह ऑब्जेक्ट पर एक custom field है जो स्कोर रखता है। उसे ऐसा नाम दें जो यूज़र समझें, जैसे Predicted Quantity।

**terminal state।** यह नियम बताता है कि रिकॉर्ड कब पूरा हुआ। Daily Sales के लिए: quantity ज़ीरो या उससे ज़्यादा है, यानी किसी ने भर दी है। opportunity के लिए: वह closed है। उसके बाद नए प्रेडिक्शन की ज़रूरत नहीं, और रखे स्कोर की तुलना असलियत से हो सकती है।

**Segment।** एक मॉडल हो तो इसे छोड़ें। दो हों, तो हर एक को फ़िल्टर मिलता है, ताकि हर रिकॉर्ड सही वाले के पास जाए।

**Actionable वेरिएबल।** वे फ़ील्ड चुनें जिन पर यूज़र का असर है। मैनेजर discount और promotion बदल सकता है, पर स्टोर को दूसरे शहर नहीं ले जा सकता। city चुनें, तो card बेतुकी सलाह देता है।

सेटिंग देखें और **Deploy** दबाएँ। आज के wizard के लेबल वीडियो से थोड़े अलग हैं, इसलिए Next दबाने से पहले हर स्टेप पढ़ें।
