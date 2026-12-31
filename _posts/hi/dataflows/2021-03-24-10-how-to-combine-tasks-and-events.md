---
title: append से activities डेटासेट बनाएँ
description: Salesforce activities को दो ऑब्जेक्ट, Task और Event, में रखता है। दोनों पढ़ें, एक जैसे फ़ील्ड दें और एक activities डेटासेट में append करें।
lang: hi
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: tasks और events को append करें
icon: list-plus
permalink: "/hi/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: activities को दो ऑब्जेक्ट क्यों चाहिए
- at: 457
  label: उदाहरण के लिए sales ऐप
- at: 484
  label: event नोड ढूँढें
- at: 512
  label: Tasks, फिर append
- at: 546
  label: पाँच नोड जो चाहिए
questions:
- q: सारी Salesforce activities वाला एक डेटासेट कैसे बनाएँगे?
  a: दो digest नोड से Task और Event पढ़ें, दोनों में मिलते फ़ील्ड जोड़ें, append करें और नतीजा register करें। type फ़ील्ड जोड़ें ताकि उन्हें अलग पहचान सकें।
- q: दो सोर्स के कॉलम अलग हैं। append से पहले क्या करेंगे?
  a: दोनों को एक जैसे फ़ील्ड नाम और टाइप दें, और जो नहीं हैं उन्हें तय वैल्यू से भरें। डेटाफ़्लो में disjoint schema की इजाज़त भी दे सकते हैं, जिससे गायब वैल्यू खाली रहती हैं।
snippets:
- title: दो सोर्स append करें
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"मुझे सारी activities दिखाओ" सबसे आम माँगों में से है, और पढ़ने को कोई एक Activity ऑब्जेक्ट नहीं है। कॉल और to-do Task में हैं। मीटिंग Event में। आपको उन्हें साथ लाना होता है।

इसमें पाँच नोड लगते हैं:

1. Event पढ़ें।
2. Task पढ़ें।
3. Event में फ़ील्ड जोड़ें।
4. Task में फ़ील्ड जोड़ें।
5. दोनों को append करें।

असली काम स्टेप 3 और 4 हैं। दोनों तरफ़ एक जैसे नाम वाले एक जैसे कॉलम होने चाहिए। "Task" या "Event" कहने वाला फ़ील्ड जोड़ें, वरना बाद में अलग नहीं कर पाएँगे। append के बाद आप owner लुकअप कर सकते हैं, या नतीजे को account और opportunity से join कर सकते हैं।

आपको इसे खुद ईजाद नहीं करना। टेम्पलेट से Sales Analytics ऐप बनाएँ, उसका डेटाफ़्लो खोलें और "event" सर्च करें। नोड अपने सारे फ़ील्ड के साथ वहाँ हैं, और आप उन्हें JSON व्यू से कॉपी कर सकते हैं। यह करने लायक है, भले कोई ऐप खुद इस्तेमाल न करे।
