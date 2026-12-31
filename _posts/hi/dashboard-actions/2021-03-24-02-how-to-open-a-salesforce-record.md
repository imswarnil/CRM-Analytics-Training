---
title: डैशबोर्ड से Salesforce रिकॉर्ड कैसे खोलें
description: 'opportunity name पर एक्शन सेट करें: ऑब्जेक्ट और रिकॉर्ड ID वाला डेटासेट फ़ील्ड चुनें, और तय करें कि यूज़र रिकॉर्ड खोलें या quick action चलाएँ।'
lang: hi
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: रिकॉर्ड खोलें
icon: external-link
permalink: "/hi/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: वह फ़ील्ड चुनें जिस पर यूज़र क्लिक करें
- at: 183
  label: खोलने वाला ऑब्जेक्ट चुनें
- at: 197
  label: डेटासेट में रिकॉर्ड ID होनी चाहिए
- at: 223
  label: Display fields
- at: 247
  label: रिकॉर्ड खोलें या quick action चलाएँ
questions:
- q: एक्शन कुछ नहीं खोलता या गलत रिकॉर्ड खोलता है। पहले क्या जाँचेंगे?
  a: एक्शन सेटअप में record ID फ़ील्ड जाँचें। उसमें चुने हुए ऑब्जेक्ट की ID होनी चाहिए, जैसे Opportunity के लिए Opportunity ID।
- q: क्या यूज़र बिना एक्सेस वाले रिकॉर्ड को डैशबोर्ड एक्शन से एडिट कर सकता है?
  a: नहीं। एक्शन यूज़र के अपने Salesforce एक्सेस से चलता है। अगर वह Salesforce में रिकॉर्ड खोल या एडिट नहीं कर सकता, तो एक्शन इसे नहीं बदलता।
snippets:
- title: opportunity name की सेटिंग
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
लक्ष्य: जब भी किसी को opportunity का नाम दिखे, वह उस opportunity तक पहुँच सके।

**Configure Actions** में Name फ़ील्ड चुनें और पैनल भरें:

1. **Salesforce object**: जिस तरह का रिकॉर्ड खोलना है, यहाँ Opportunity।
2. **Record ID field**: डेटासेट का वह फ़ील्ड जिसमें उस रिकॉर्ड की ID है, यहाँ Opportunity ID।
3. **Display fields**: अगर यूज़र को कई रिकॉर्ड में से चुनना पड़े तो क्या दिखे। यहाँ एक नाम से एक ही opportunity जुड़ी है, इसलिए नाम काफ़ी है।
4. **Open Salesforce record**: इसे चालू करें।
5. **Perform Salesforce actions**: ऑब्जेक्ट के सारे quick action की इजाज़त दें, या कुछ चुनें।

कई ऑर्ग के रिकॉर्ड के लिए और रो की वैल्यू वाले कस्टम URL के लिए भी विकल्प हैं।

ज़्यादातर गड़बड़ी ID से होती है। अगर जगह बचाने के लिए रेसिपी ने Opportunity ID हटा दी, तो एक्शन के पास खोलने को कुछ नहीं है। ID फ़ील्ड को डेटासेट में रखें, चाहे कोई चार्ट उसे न दिखाए।
