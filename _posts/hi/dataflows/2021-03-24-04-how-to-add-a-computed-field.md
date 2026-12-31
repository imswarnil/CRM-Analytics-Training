---
title: 'computeExpression: डेटाफ़्लो में फ़ील्ड कैसे जोड़ें'
description: डेटाफ़्लो में computeExpression नोड जोड़ें और SAQL case statement से सेल्स stage को नंबर दें, ताकि चार्ट उन्हें आपकी टीम के क्रम में सॉर्ट करें।
lang: hi
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: computed फ़ील्ड जोड़ें
icon: calculator
permalink: "/hi/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: तय करें कि नोड कहाँ जाए
- at: 750
  label: नोड को नाम दें और source चुनें
- at: 764
  label: Merge with source का मतलब
- at: 790
  label: stage order फ़ील्ड लिखें
- at: 846
  label: पेस्ट करने से पहले SAQL टेस्ट करें
questions:
- q: computeExpression नोड में Merge with source क्या करता है?
  a: चालू हो, तो आउटपुट में सारे इनपुट फ़ील्ड और नए फ़ील्ड होते हैं। बंद हो, तो सिर्फ़ नए फ़ील्ड अगले नोड में जाते हैं।
- q: case statement डैशबोर्ड की जगह डेटाफ़्लो में क्यों रखें?
  a: वह डेटा लोड होते समय एक बार कैलकुलेट होता है, और हर लेंस और डैशबोर्ड वही नियम इस्तेमाल करता है। डैशबोर्ड में वह हर क्वेरी के साथ चलता और कई जगह कॉपी होता।
snippets:
- title: सेल्स stage को नंबर दें
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
computeExpression नोड एक बार में एक रो पर काम करता है। यहाँ वह हर stage name में नंबर जोड़ता है, क्योंकि चार्ट टेक्स्ट को अक्षर से सॉर्ट करते हैं, सेल्स प्रोसेस से नहीं।

1. register नोड से पहले का आख़िरी नोड ढूँढें और उसका नाम याद रखें। अगले स्टेप में चाहिए।
2. compute expression नोड जोड़ें और वह नोड source के रूप में चुनें।
3. **Merge with source** चालू रहने दें, वरना आपके मूल फ़ील्ड गायब हो जाएँगे।
4. एक फ़ील्ड जोड़ें, उसका टाइप Text रखें और `case` expression पेस्ट करें।
5. सेव करें।

नोड को हर उस augment के बाद रखें जिसके फ़ील्ड आप इस्तेमाल करते हैं। account join होने से पहले account का फ़ील्ड मौजूद नहीं होता।

बॉक्स आपका SAQL नहीं जाँचता। गलती तभी दिखती है जब डेटाफ़्लो चलता है। expression को पहले लेंस के SAQL एडिटर में आज़माएँ, फिर यहाँ कॉपी करें।

हमेशा `else` लिखें, ताकि अगले साल जुड़ी stage को भी वैल्यू मिले।
