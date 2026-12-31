---
title: Role hierarchy को flatten कैसे करें
description: flatten नोड किसी रोल के ऊपर के हर मैनेजर को एक फ़ील्ड में लिखता है। देखें कि parent-child टेबल path कैसे बनती है, और रो-लेवल सिक्योरिटी को इसकी ज़रूरत क्यों है।
lang: hi
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: hierarchy को flatten करें
icon: network
permalink: "/hi/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: flatten कब चाहिए
- at: 976
  label: कागज़ पर एक छोटी hierarchy
- at: 1017
  label: वही hierarchy टेबल के रूप में
- at: 1046
  label: flatten क्या जोड़ता है
- at: 1121
  label: path को अपने डेटासेट से join करें
- at: 1169
  label: मैनेजर अपनी टीम की रो कैसे देखते हैं
questions:
- q: flatten transformation क्या करता है?
  a: 'वह node और parent की टेबल पढ़ता है और हर node को दो नए फ़ील्ड देता है: उसके ऊपर के सबकी multi-value लिस्ट, और वही path टेक्स्ट के रूप में।'
- q: मैनेजर को अपने नीचे के सबके रिकॉर्ड कैसे दिखाएँगे?
  a: role hierarchy को flatten करें, रोल को हर रिकॉर्ड के owner से join करें, और ऐसा security predicate लिखें जो जाँचे कि यूज़र का रोल उस लिस्ट में है या नहीं।
- q: रोल के अलावा कौन सी hierarchy flatten कर सकते हैं?
  a: parent फ़ील्ड वाली कोई भी, जैसे parent account, product family या territory।
snippets:
- title: user roles को flatten करें
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Salesforce में हर रोल सिर्फ़ अपने सीधे parent को जानता है। टेबल कहती है कि Z, V को रिपोर्ट करता है, और V, M को, पर कोई रो नहीं कहती कि Z, M के भी नीचे है।

flatten उस सीढ़ी पर चढ़ता है और पूरा path एक रो में लिखता है। Z के लिए नतीजा "V, M" है। सबसे ऊपर वाले रोल के ऊपर कोई नहीं।

यह तब काम आता है जब आप इसे अपने डेटा से join करें:

1. user roles पढ़ें और flatten करें।
2. नतीजे को रोल से users के साथ join करें।
3. users को owner से opportunity के साथ join करें।

अब हर opportunity अपने owner के ऊपर के रोल की लिस्ट रखती है। M की अपनी कोई डील न हो, फिर भी M का रोल टीम की हर रो पर है, इसलिए security rule M को उन्हें देखने दे सकता है।

एक सेटिंग उलझन पैदा करती है। default में लिस्ट में सिर्फ़ ऊपर के रोल होते हैं, खुद वह रोल नहीं। दोनों चाहिए तो **Include self ID** चालू करें, या अपने security rule में record owner जोड़ें।
