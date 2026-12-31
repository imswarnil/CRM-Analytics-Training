---
title: दो डेटासेट के बीच date parts कैसे कनेक्ट करें
description: डेट फ़िल्टर दोनों डेटासेट पर चलता है, पर महीने के बार पर क्लिक नहीं। चार्ट जो साल और महीने के फ़ील्ड सच में भेजता है उन्हें कनेक्ट करें।
lang: hi
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: date parts कनेक्ट करें
icon: calendar-range
permalink: "/hi/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: डेटा में date parts तैयार करें
- at: 784
  label: कनेक्ट की तारीख़ें और डेट फ़िल्टर
- at: 828
  label: महीने पर क्लिक कुछ नहीं करता
- at: 856
  label: date group का असली नाम
- at: 894
  label: JSON में कनेक्शन एडिट करें
- at: 984
  label: क्लिक टेस्ट करें
questions:
- q: दो डेटासेट Close Date पर कनेक्ट हैं, पर महीने के बार पर क्लिक दूसरे चार्ट को फ़िल्टर नहीं करता। क्यों?
  a: चार्ट तारीख़ नहीं, साल और महीने का जुड़ा हुआ फ़ील्ड भेजता है। उस जुड़े फ़ील्ड को अपना कनेक्शन चाहिए।
- q: '"This week" या "Late" जैसा date बकेट कहाँ कैलकुलेट करें?'
  a: रेसिपी या डेटाफ़्लो में। वह साधारण फ़ील्ड बन जाता है जिससे सब फ़िल्टर कर सकते हैं, और बाइंडिंग की ज़रूरत नहीं।
snippets:
- title: साल और महीने पर कनेक्शन
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
दो डेटासेट close date पर कनेक्ट हैं। ऊपर का डेट फ़िल्टर दोनों चार्ट बदलता है, जैसी उम्मीद थी। पर एक महीने के बार पर क्लिक सिर्फ़ अपने डेटासेट को बदलता है।

वजह वह है जो चार्ट भेजता है। साल और महीने से ग्रुप किया चार्ट तारीख़ नहीं भेजता। वह बीच में तीन tilde वाला जुड़ा फ़ील्ड भेजता है, `CloseDate_Year~~~CloseDate_Month`। आपके कनेक्शन में वह नहीं है।

1. चार्ट की क्वेरी देखें और date group का नाम कॉपी करें।
2. JSON खोलें और `dataSourceLinks` ढूँढें।
3. तारीख़ वाला कनेक्शन कॉपी करें और नए के रूप में पेस्ट करें।
4. कॉपी में हर डेटासेट के लिए साल और महीने वाला नाम डालें।

मूल वाला भी रखें। डेट फ़िल्टर को अब भी उसकी ज़रूरत है। वीडियो समय बचाने के लिए उसे सीधे बदल देता है।

अगर चार्ट तिमाही से ग्रुप करता है, तो तिमाही के नाम का कनेक्शन बनाएँ। अपने date group के लिए रेसिपी में फ़ील्ड जोड़ें और उसे कनेक्ट करें।
