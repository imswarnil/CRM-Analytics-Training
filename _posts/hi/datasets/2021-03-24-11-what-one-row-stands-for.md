---
title: 'डेटासेट का ग्रेन: एक रो क्या दर्शाती है'
nav: ग्रेन क्या है?
description: ग्रेन वह है जो डेटासेट की एक रो दर्शाती है। उसे चुनना, लुकअप से बनाए रखना, और दो गिनती की तुलना से जाँचना सीखें।
lang: hi
section: datasets
number: 11
slug: what-one-row-stands-for
icon: scan-search
permalink: "/hi/datasets/what-one-row-stands-for/"
video: y75FIZalPHU
start: 97.7
end: 419.8
moments:
- at: 97
  label: डेटासेट किस बारे में है
- at: 164
  label: एक रो, एक opportunity
- at: 204
  label: 1,000 रो अंदर, 1,000 रो बाहर
- at: 286
  label: अनजान डेटासेट का ग्रेन निकालें
- at: 350
  label: लेंस में जाँचें
questions:
- q: डेटासेट का ग्रेन क्या होता है?
  a: वह जो एक रो दर्शाती है, जैसे एक opportunity या एक opportunity product। वह तय करता है कि किन गिनती और जोड़ पर भरोसा कर सकते हैं।
- q: आपको बिना documentation का डेटासेट मिलता है। उसका ग्रेन कैसे निकालेंगे?
  a: रो की गिनती की तुलना जिस ID पर शक है उसकी unique गिनती से करें। दोनों बराबर हों और कोई ID खाली न हो, तो वही ID ग्रेन है। रो ID से ज़्यादा हों, तो रो दोहरा रही हैं।
snippets:
- title: रो की तुलना unique opportunity ID से करें
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by all;
    q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
ग्रेन एक सवाल का जवाब है: यहाँ एक रो क्या है? opportunity डेटासेट में वह एक opportunity है। case डेटासेट में एक case।

आप ग्रेन तब तय करते हैं जब root ऑब्जेक्ट चुनते हैं। लुकअप उसे बनाए रखते हैं। 1,000 opportunity अंदर जाएँ और आप उनका account व owner लुकअप करें, तो 1,000 रो बाहर आती हैं, बस चौड़ी। बाद में डेटासेट जोड़ने के लिए जो parent फ़ील्ड चाहिए होंगे, उन्हें जोड़ें।

जब कोई बिना नोट के डेटासेट दे, तो उसे जाँचें:

1. उसे लेंस में खोलें और रो की गिनती पढ़ें।
2. मेज़र को जिस ID पर शक है उसकी unique गिनती में बदलें।
3. दोनों नंबर की तुलना करें।

अगर दोनों 674 कहें, तो हर रो अलग opportunity है और amount का जोड़ रिपोर्ट करना सुरक्षित है। रो ID से ज़्यादा हों, तो कुछ opportunity एक से ज़्यादा बार हैं और जोड़ बहुत ज़्यादा है।

ग्रेन डेटासेट के description में लिखें। अगला आदमी सबसे पहले यही पूछेगा।
