---
title: रेसिपी में lag से पिछली रो कैसे पाएँ
nav: lag से पिछली रो
description: multiple row formula चालू करें और lag से पिछली रो पढ़ें। opportunity से partition और तारीख़ से क्रम दें, वरना दूसरी डील की वैल्यू मिलेगी।
lang: hi
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/hi/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: वही डील के स्नैपशॉट
- at: 605
  label: पिछला amount
- at: 646
  label: multiple row formula चालू करें
- at: 764
  label: opportunity से partition करें
- at: 789
  label: स्नैपशॉट तारीख़ से क्रम दें
- at: 873
  label: stage के लिए भी यही करें
questions:
- q: रेसिपी में window फ़ंक्शन क्या है?
  a: ऐसा फ़ॉर्मूला जो उसी ग्रुप की दूसरी रो पढ़ सकता है, जैसे पिछली रो या running total। aggregate के उलट, वह हर रो रखता है।
- q: lag किसी दूसरी opportunity का amount लौटाता है। क्या गलत है?
  a: partition गायब है या गलत फ़ील्ड पर है। opportunity ID से partition करें ताकि फ़ॉर्मूला दो डील के पार कभी न पढ़े।
snippets:
- title: पिछला amount (Multiple row formula चालू)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger: CRM Analytics डेटा प्लेटफ़ॉर्म की बेस्ट प्रैक्टिस'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
सैंपल फ़ाइल में वही कुछ opportunity कई तारीख़ों पर हैं। हर रो पर आप देखना चाहते हैं कि एक तारीख़ पहले amount क्या था।

साधारण फ़ॉर्मूला एक बार में एक रो देखता है। दूसरी रो पढ़ने के लिए **Custom Formula** खोलें और **Multiple row formula** चालू करें। फिर सेट करें:

- **Formula:** `lag(Amount)`, जो पिछली रो पढ़ता है।
- **Partition by:** opportunity। रो अलग ग्रुप में रहती हैं, इसलिए एक डील को दूसरी की वैल्यू कभी नहीं मिलती।
- **Order by:** स्नैपशॉट तारीख़, ascending। क्रम के बिना "पहले" का कोई मतलब नहीं।

आउटपुट टाइप चुनें, फ़ील्ड का नाम "Previous Amount" रखें और Apply पर क्लिक करें। stage फ़ील्ड के साथ यही करें और आउटपुट में text चुनें।

हर डील की पहली रो के पहले कुछ नहीं, इसलिए वह null है। वह ज़ीरो नहीं है। टेक्स्ट के लिए "N/A" जैसा default रख सकते हैं।

`lead` उल्टी दिशा में वैसे ही चलता है। Salesforce बाकी, जैसे `first_value` और `rank`, window फ़ंक्शन वाले help पेज पर बताता है।
