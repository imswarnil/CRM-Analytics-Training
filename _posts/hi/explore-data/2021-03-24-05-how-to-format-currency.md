---
title: लेंस में currency फ़ॉर्मेट करें और API name देखें
nav: Currency और API name
description: कस्टम फ़ॉर्मेट से मेज़र में currency का चिह्न लगाएँ, उसे पूरे डेटासेट पर लागू करें, और समझें कि SAQL को असली API name ही क्यों चाहिए।
lang: hi
section: explore-data
number: 5
slug: how-to-format-currency
icon: euro
permalink: "/hi/explore-data/how-to-format-currency/"
video: G3NLtd5A1VM
start: 736.6
end: 889.7
moments:
- at: 736
  label: नंबर फ़ॉर्मेट खोलें
- at: 755
  label: अपना चिह्न खुद लिखें
- at: 804
  label: सबके लिए सेव करें
- at: 833
  label: नतीजा जाँचें
- at: 861
  label: SAQL में API name ही रहते हैं
questions:
- q: आपने फ़ील्ड का नाम बदला, पर नए नाम वाली SAQL क्वेरी फ़ेल हो जाती है। क्यों?
  a: लेबल बदला है, API name नहीं। लेबल कुछ भी हो, SAQL API name इस्तेमाल करता है, जैसे 'AccountId.Name'।
- q: क्या euro फ़ॉर्मेट amount को euro में बदल देता है?
  a: नहीं। वह सिर्फ़ नंबर दिखाने का तरीका बदलता है। बदलने के लिए रेसिपी में वैल्यू कैलकुलेट करें या Salesforce के converted currency फ़ील्ड इस्तेमाल करें।
snippets:
- title: लेबल नहीं, API name इस्तेमाल करें
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
बिना currency चिह्न वाला amount लोगों को अंदाज़ा लगाने पर छोड़ देता है। इसे डेटासेट के लिए एक बार ठीक करें:

1. लेंस में **Fields** खोलें और मेज़र चुनें, यहाँ Amount।
2. कोई नंबर फ़ॉर्मेट चुनें। कई currency स्टाइल तैयार मिलते हैं।
3. अगर आपका नहीं है, तो कस्टम फ़ॉर्मेट शुरू करें और ज़रूरी चिह्न पेस्ट करें, जैसे €।
4. सेव करें, और पक्का करें कि बदलाव हर जगह लागू हुआ।

पेज रिफ़्रेश करें और amount का जोड़ देखें। अगर आपने लेंस सेव नहीं किया था, तो डेटासेट दोबारा खोलें; फ़ॉर्मेट वहीं रहता है क्योंकि वह डेटासेट का है।

फ़ॉर्मेट सिर्फ़ डिस्प्ले सेटिंग है। वह नंबर के आगे euro का चिह्न लगाता है, पर कुछ कन्वर्ट नहीं करता। अगर डेटा डॉलर में है, तो अब चार्ट गलत है।

नए लेबल से फ़ील्ड के नाम नहीं बदलते। SAQL में account name अब भी `AccountId.Name` है, चाहे हर चार्ट पर "Account Name" लिखा हो। जब क्वेरी को फ़ील्ड न मिले, तो जाँचें कि आपने API name इस्तेमाल किया है।
