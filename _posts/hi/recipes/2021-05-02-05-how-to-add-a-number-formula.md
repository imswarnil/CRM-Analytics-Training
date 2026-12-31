---
title: नंबर फ़ॉर्मूला जोड़ें और कॉलम छिपाएँ
nav: नंबर फ़ॉर्मूला
description: custom formula से एक amount को दूसरे से घटाएँ, precision और scale रखें, और Columns टैब से वे फ़ील्ड छिपाएँ जो डेटासेट को नहीं चाहिए।
lang: hi
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/hi/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: तुलना के दो amount
- at: 953
  label: custom formula लिखें
- at: 989
  label: precision चुनें
- at: 1030
  label: scale और default वैल्यू
- at: 1068
  label: Columns में फ़ील्ड छिपाएँ और दिखाएँ
questions:
- q: Amount minus InvoiceAmount कुछ रो में खाली है। क्यों?
  a: दो में से एक फ़ील्ड null है, जैसे लुकअप को मैच नहीं मिला। null के साथ कैलकुलेशन null देती है, इसलिए अगर ज़ीरो सही वैल्यू हो तो पहले null बदलें।
- q: रेसिपी में कोई फ़ील्ड कहाँ से आया, कैसे पता करेंगे?
  a: नोड का Columns टैब खोलें। वह हर फ़ील्ड उसके सोर्स के साथ दिखाता है, जो तब मदद करता है जब दो इनपुट के नाम मिलते हों।
links:
- title: 'Salesforce Blogger: CRM Analytics डेटा प्लेटफ़ॉर्म की बेस्ट प्रैक्टिस'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
लुकअप ने हर रो में दो amount रखे: Salesforce वाला और invoice फ़ाइल वाला। अब आपको अंतर चाहिए।

1. amount कॉलम चुनें और **Custom Formula** खोलें।
2. फ़ील्ड का नाम लिखना शुरू करें और सुझावों से चुनें। external amount घटाएँ।
3. आउटपुट टाइप number रखें।
4. **precision**, यानी कुल अंक, और **scale**, यानी दशमलव के बाद के अंक, रखें।
5. फ़ील्ड को नाम दें और Apply पर क्लिक करें।

सोच-समझकर precision चुनें। करोड़ों रो पर ज़रूरत से ज़्यादा अंक जगह लेते हैं। बहुत कम होना बदतर है, क्योंकि बड़ा नंबर फिर समाता नहीं। सबसे बड़ी संभव वैल्यू सोचें, फिर थोड़ी जगह और जोड़ें।

**Columns** टैब सारे फ़ील्ड और वे कहाँ से आए, दिखाता है। जिन्हें कोई डैशबोर्ड इस्तेमाल नहीं करेगा उन्हें छिपाएँ। वे अंतिम डेटासेट से निकल जाते हैं, पर आप उन्हें कभी भी दोबारा दिखा सकते हैं।
