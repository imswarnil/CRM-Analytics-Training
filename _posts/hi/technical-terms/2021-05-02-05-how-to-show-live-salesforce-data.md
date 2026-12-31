---
title: SOQL step से लाइव Salesforce डेटा कैसे दिखाएँ
nav: SOQL से लाइव डेटा
description: SOQL step सीधे Salesforce पढ़ता है, इसलिए डैशबोर्ड अगले डेटा जॉब से पहले आज के case दिखा सकता है। सिर्फ़ एक-दो नंबर के लिए इस्तेमाल करें।
lang: hi
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/hi/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: डेटासेट के नंबर पुराने क्यों हो सकते हैं
- at: 456
  label: सीधे Salesforce से पूछें
- at: 480
  label: परफ़ॉर्मेंस का ध्यान रखें
questions:
- q: डैशबोर्ड को पिछले एक घंटे के case दिखाने हैं। डेटासेट रात में रिफ़्रेश होता है। आप क्या सुझाएँगे?
  a: उस एक नंबर के लिए SOQL step जोड़ें, ताकि वह सीधे Salesforce पढ़े। बाकी डेटासेट पर रखें, क्योंकि बहुत से SOQL step डैशबोर्ड को धीमा करते हैं।
- q: SOQL step फ़ेसेटिंग के साथ कैसा बर्ताव करता है?
  a: वह इसे सपोर्ट नहीं करता। अगर कहीं और का क्लिक रिज़ल्ट फ़िल्टर करे, तो आपको सेलेक्शन बाइंडिंग से भेजना होगा।
snippets:
- title: आज खुले case गिनें
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers: soql step type'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
डेटासेट एक कॉपी है। अगर आख़िरी जॉब आधी रात को चला, तो आज सुबह खुला case उसमें नहीं है। ज़्यादातर चार्ट के लिए यह ठीक है। "इस अकाउंट के आज खुले case" जैसे नंबर के लिए नहीं।

**SOQL step** इसे हल करता है। वह डेटासेट को छोड़ता है और डैशबोर्ड के हर बार लोड होने पर सीधे Salesforce से पूछता है। क्वेरी SOQL में लिखी जाती है, वही भाषा जो Salesforce डेवलपर इस्तेमाल करते हैं, और डैशबोर्ड JSON में जाती है।

इस्तेमाल से पहले तीन बातें जानें:

- क्वेरी का हर फ़ील्ड string, number या group के रूप में भी लिखा होना चाहिए।
- देखने वाले को ऑब्जेक्ट और उसके फ़ील्ड का एक्सेस चाहिए, और उसे सिर्फ़ वही रिकॉर्ड मिलते हैं जो Salesforce उसे देखने देता है।
- वह दूसरे चार्ट के साथ facet नहीं करता।

यह लाइव सिस्टम पर काम भी डालता है और डेटासेट क्वेरी से धीमा है। हर डैशबोर्ड पर एक-दो ठीक हैं। अगर आपके ज़्यादातर चार्ट को लाइव डेटा चाहिए, तो शायद Salesforce रिपोर्ट बेहतर टूल है।
