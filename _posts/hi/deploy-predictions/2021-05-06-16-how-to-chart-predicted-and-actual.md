---
title: लेंस में predicted और actual वैल्यू का चार्ट
nav: Predicted बनाम actual
description: 'स्कोर किया डेटासेट explore करें: एक शहर के टॉप items की लिस्ट, फिर हर रिकॉर्ड के एक डॉट वाला scatter plot, जो मॉडल की गलती दिखाए।'
lang: hi
section: deploy-predictions
number: 16
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: "/hi/deploy-predictions/how-to-chart-predicted-and-actual/"
video: rrJG90wzjqw
start: 569.3
end: 841.4
moments:
- at: 569
  label: स्कोर से क्या कर सकते हैं
- at: 638
  label: 'दो average: असली और predicted'
- at: 671
  label: Boston के टॉप items
- at: 740
  label: अकेले रिकॉर्ड से ग्रुप करें
- at: 780
  label: scatter plot में बदलें
- at: 824
  label: जहाँ डॉट फैल जाते हैं
questions:
- q: CRM Analytics में actual बनाम predicted चार्ट कैसे बनाते हैं?
  a: स्कोर किया डेटासेट लेंस में खोलें, असली वैल्यू और predicted वैल्यू का average जोड़ें, record ID या नाम से ग्रुप करें और scatter plot चुनें।
- q: इस चार्ट में city की जगह रिकॉर्ड से ग्रुप क्यों करें?
  a: शहर का average गलतियाँ छिपाता है, क्योंकि बहुत ऊँची और बहुत नीची वैल्यू एक-दूसरे को काट देती हैं। हर रिकॉर्ड का एक डॉट उन्हें दिखाता है।
---
स्कोर किए डेटासेट में हर रिकॉर्ड के दो नंबर हैं, असली quantity और predicted। उसे लेंस में खोलें।

**प्लानिंग के लिए लिस्ट।** Boston पर फ़िल्टर करें, item से ग्रुप करें और average predicted quantity से सॉर्ट करें। आपको दिखता है कि क्या सबसे अच्छा बिकेगा। demo में सिर्फ़ पुराने रिकॉर्ड हैं। डेटा में अगस्त के प्लान किए रिकॉर्ड हों, तो यह लिस्ट मैनेजर को सही stock मँगाने में मदद करेगी।

**जाँच के लिए चार्ट।**

1. असली quantity का average और predicted quantity का average जोड़ें।
2. record name से ग्रुप करें, ताकि हर रिकॉर्ड एक डॉट हो।
3. scatter plot में बदलें। legend बंद करें और डॉट छोटे करें।

अच्छे प्रेडिक्शन diagonal के पास रहते हैं, जहाँ दोनों नंबर बराबर हैं। यहाँ कई जगह डॉट फैल जाते हैं, ज़्यादातर बड़ी quantity में। कुछ बहुत बड़ी बिक्री का प्रेडिक्शन सिर्फ़ करीब 500 है।

मॉडल पेज पर ऐसा ही चार्ट है, पर आप अपने वर्ज़न को city या महीने से फ़िल्टर करके कमज़ोर जगह ढूँढ सकते हैं।
