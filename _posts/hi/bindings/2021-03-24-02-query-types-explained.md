---
title: 'क्वेरी के प्रकार: aggregateflex, saql, soql'
description: क्वेरी का प्रकार तय करता है कि बाइंडिंग कैसे लिखें। डैशबोर्ड JSON में aggregateflex, grain, saql, staticflex और soql step पहचानना सीखें।
lang: hi
section: bindings
number: 2
slug: query-types-explained
nav: क्वेरी के प्रकार
icon: layers
permalink: "/hi/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, compact रूप
- at: 444
  label: Grain, पुरानी वैल्यू टेबल
- at: 469
  label: SAQL क्वेरी
- at: 519
  label: अपनी वैल्यू वाली custom query
- at: 574
  label: Direct query और Apex
- at: 674
  label: 'उदाहरण: लॉग इन यूज़र पढ़ें'
questions:
- q: compact-form क्वेरी क्या है?
  a: ऐसी क्वेरी जो measures, groups और filters जैसी अलग JSON properties में स्टोर होती है। क्लिक से चार्ट बनाने पर यही मिलती है, और उसका आम टाइप aggregateflex है।
- q: Apex step कब इस्तेमाल करेंगे?
  a: जब न डेटासेट, न SOQL डेटा दे सके, जैसे जब दूसरा API कॉल करना हो या जटिल लॉजिक चलाना हो। इसके लिए Apex REST class और उसे सँभालने वाला डेवलपर चाहिए।
- q: क्या soql step फ़ेसेटिंग में हिस्सा लेता है?
  a: नहीं। उसके रिज़ल्ट दूसरी क्वेरी को फ़िल्टर कर सकते हैं, पर वह बाइंडिंग आपको खुद लिखनी पड़ती है।
snippets:
- title: वही सवाल compact रूप में
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: और SAQL के रूप में
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
क्वेरी को बाइंड करने से पहले JSON में उसका टाइप देखें। टाइप बताता है कि वैल्यू किस आकार की होनी चाहिए।

- **aggregateflex** क्लिक करने पर मिलता है। measures, groups और filters अलग-अलग properties होती हैं। लोग इसे compact form कहते हैं।
- **grain** एक-एक रो वाली टेबल का पुराना टाइप है। पुराने डैशबोर्ड में अब भी मिलता है।
- **saql** पूरी क्वेरी को टेक्स्ट की एक लाइन के रूप में रखता है।
- **staticflex** custom query है। वैल्यू आप खुद लिखते हैं, अक्सर toggle के लिए। पहले इसे static step कहते थे।
- **soql** Salesforce ऑब्जेक्ट को सीधे पढ़ता है, देखने वाले व्यक्ति के एक्सेस से।
- **apex** आपकी अपनी Apex class को कॉल करता है।

आख़िरी उदाहरण User ऑब्जेक्ट से एक रिकॉर्ड माँगता है, यानी लॉग इन व्यक्ति। फिर बाइंडिंग वह नाम दिखा सकती है।

अगर आप compact क्वेरी की बाइंडिंग SAQL क्वेरी में कॉपी करें, तो वह अक्सर फ़ेल होगी, क्योंकि एक लिस्ट चाहती है और दूसरी टेक्स्ट।
