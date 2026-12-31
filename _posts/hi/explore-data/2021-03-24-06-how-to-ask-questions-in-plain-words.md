---
title: लेंस से आसान शब्दों में सवाल कैसे पूछें
nav: आसान शब्दों में पूछें
description: '"amount by industry" जैसा सवाल टाइप करें और चार्ट पाएँ। जानें कि कौन सी सेटिंग चालू करें और सवाल कैसे लिखें कि वह काम करे।'
lang: hi
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/hi/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: टाइप किए सवाल क्यों ज़रूरी हैं
- at: 919
  label: इसके पीछे की सेटिंग
- at: 945
  label: मेज़र पहले लिखें
- at: 970
  label: रंग साथ आते हैं
questions:
- q: लेंस में सवाल टाइप करने वाला बॉक्स नहीं है। क्या जाँचेंगे?
  a: जाँचें कि Setup में Analytics सेटिंग के नीचे Enable Conversational Exploration चालू है।
- q: डेटासेट को कैसे तैयार करें कि टाइप किए सवाल अच्छे से चलें?
  a: फ़ील्ड को वे नाम दें जो लोग बातचीत में बोलते हैं, जैसे Account Name या Industry, और बेज़रूरत फ़ील्ड छिपा दें। तब सुझाव समझना आसान होता है।
links:
- title: 'Trailhead: conversational query से डैशबोर्ड बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
आप सवाल टाइप कर सकते हैं और लेंस को चार्ट बनाने दे सकते हैं। Salesforce इसे conversational exploration कहता है। यह उन लोगों की मदद करता है जिन्हें नहीं पता कि डेटा ग्रुप करने वाला बटन कौन सा है।

एडमिन इसे एक बार चालू करता है, Setup में Analytics सेटिंग के नीचे।

फिर डेटासेट खोलें और टाइप करें। पहले मेज़र लिखें, फिर बताएँ कि उसे कैसे बाँटना है:

- `amount by industry`
- वही सवाल, दूसरे ग्रुप के रूप में account type जोड़कर

टाइप करते समय सुझाव आते हैं। वह चुनें जिसमें सही फ़ील्ड का नाम है, क्योंकि "industry" एक से ज़्यादा ऑब्जेक्ट पर हो सकता है। चार्ट तुरंत बदलता है, और आप वहाँ से लेंस के साधारण टूल से आगे बढ़ सकते हैं।

Fields पैनल में सेट किए लेबल और रंग यहाँ भी इस्तेमाल होते हैं। वह काम पहले करने की यह अच्छी वजह है: लोग "rep name" लिखते हैं, `OwnerId.Name` नहीं।

अगर जवाब अजीब लगे, तो पढ़ें कि चार्ट के अनुसार वह क्या नाप रहा है। आम वजह सुझावों से चुना कोई मिलता-जुलता फ़ील्ड होती है, गलत कैलकुलेशन नहीं।
