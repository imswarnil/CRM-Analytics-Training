---
title: multi-select picklist को डेटासेट में कैसे पढ़ें
nav: multi-select picklist
description: multi-select picklist को multi-value मार्क करें और उसका separator सेट करें, ताकि CRM Analytics पूरे टेक्स्ट को नहीं, हर चुनाव को अलग गिने।
lang: hi
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/hi/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: ऐसे फ़ील्ड कहाँ से आते हैं
- at: 43
  label: डेटाफ़्लो में फ़ील्ड एडिट करें
- at: 77
  label: separator सेट करें
questions:
- q: multi-select picklist वाले चार्ट में "Email;Phone" जैसे बार दिखते हैं। कैसे ठीक करेंगे?
  a: CRM Analytics को बताएँ कि फ़ील्ड multi-value है और separator दें, Salesforce picklist के लिए सेमीकोलन। तब हर चुनाव अपने-आप में एक वैल्यू होता है।
- q: multi-value फ़ील्ड से ग्रुप किया चार्ट टोटल से ज़्यादा क्यों जोड़ सकता है?
  a: दो चुनाव वाला रिकॉर्ड हर चुनाव के नीचे एक बार गिना जाता है। हर बार अलग से सही है, पर आप उन्हें आपस में जोड़ नहीं सकते।
snippets:
- title: डेटाफ़्लो के digest नोड में multi-value फ़ील्ड
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: SAQL में multivalue फ़ील्ड'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
कुछ फ़ील्ड में एक रिकॉर्ड में एक से ज़्यादा वैल्यू होती हैं: multi-select picklist, टीम मेंबर की लिस्ट, या कॉमा से अलग नामों वाला CSV कॉलम।

बिना मदद के CRM Analytics ऐसे फ़ील्ड को एक लंबा टेक्स्ट पढ़ता है। "Customer;Partner" अपने-आप में एक वैल्यू बन जाती है, "Customer" और "Partner" के साथ, और Customer का फ़िल्टर उस रिकॉर्ड को छोड़ देता है।

इसका इलाज वहाँ होता है जहाँ ऑब्जेक्ट पढ़ा जाता है, यानी डेटाफ़्लो में:

1. ऑब्जेक्ट का digest नोड खोलें।
2. चुने हुए फ़ील्ड में जाएँ और जिसे बदलना है उसे एडिट करें।
3. उसे multi-value मार्क करें।
4. separator डालें। Salesforce multi-select picklist के लिए वह सेमीकोलन है।

अब दो चुनाव वाला रिकॉर्ड दोनों के नीचे मिलता है। अगर एक रिकॉर्ड में "Customer" है और दूसरे में "Customer;Client", तो Customer का काउंट दो आता है।

साधारण dataset builder में यह सेटिंग नहीं है, इसलिए आपको डेटाफ़्लो एडिटर चाहिए। separator किसी असली रिकॉर्ड से जाँचें, क्योंकि गलत separator कोई एरर नहीं देता और लंबे टेक्स्ट वैसे ही रह जाते हैं।
