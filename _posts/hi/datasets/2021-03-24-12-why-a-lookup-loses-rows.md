---
title: लुकअप में रो क्यों खो जाती हैं
nav: गलत दिशा में लुकअप
description: लुकअप सिर्फ़ एक मैच लौटाता है। देखें कि account से opportunity जाने पर रिकॉर्ड क्यों खोते हैं, और कौन से दूसरे विकल्प सबको लाते हैं।
lang: hi
section: datasets
number: 12
slug: why-a-lookup-loses-rows
icon: arrow-up-right
permalink: "/hi/datasets/why-a-lookup-loses-rows/"
video: y75FIZalPHU
start: 423.3
end: 659.8
moments:
- at: 423
  label: accounts जिन्हें opportunity चाहिए
- at: 473
  label: आप जो नतीजा सोचेंगे
- at: 517
  label: लुकअप क्या लौटाता है
- at: 570
  label: पालन करने का नियम
- at: 615
  label: हल करने के दूसरे तरीके
questions:
- q: आप Account से Opportunity लुकअप करते हैं और कुल amount बहुत कम है। क्यों?
  a: लुकअप हर account की एक opportunity लाता है और बाकी छोड़ देता है। Opportunity से शुरू करें, या join से पहले opportunity को account से ग्रुप करें।
- q: account डेटासेट पर opportunity का कुल amount कैसे दिखाएँगे?
  a: रेसिपी में पहले opportunity को AccountId से aggregate करें। नतीजे में हर account की एक रो होती है, इसलिए Account से लुकअप को ठीक एक मैच मिलता है।
---
मान लें आपके पास accounts की लिस्ट है और कोई उनकी opportunity बगल में चाहता है। account से opportunity लुकअप सही लगता है, और बिना एरर चलता है। नतीजा गलत है।

लुकअप एक ही मिलता रिकॉर्ड लौटाता है। एक opportunity वाला account ठीक है। तीन वाले को उनमें से एक मिलती है, और बाकी दो बिना मैसेज के गायब हो जाती हैं। बिना opportunity वाला account लिस्ट में खाली फ़ील्ड के साथ रहता है।

इसलिए यह नियम रखें: डिटेल वाले ऑब्जेक्ट से उसके parent की ओर लुकअप करें। opportunity से account चलता है, क्योंकि ढूँढने को एक account है। account से opportunity नहीं चलता।

दूसरी दिशा चाहिए ही, तो आपके विकल्प हैं:

- opportunity को account से aggregate करें, फिर टोटल लुकअप करें।
- वैल्यू की लिस्ट चाहिए तो multi-value lookup इस्तेमाल करें।
- दो डेटासेट रखें और डैशबोर्ड पर कनेक्ट करें, या SAQL क्वेरी में उन्हें blend करें।

लुकअप से पहले और बाद का टोटल मिलाएँ। यह एक जाँच इस गलती को पकड़ लेती है।
