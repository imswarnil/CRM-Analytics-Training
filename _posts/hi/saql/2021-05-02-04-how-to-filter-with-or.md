---
title: SAQL फ़िल्टर में AND को OR कैसे करें
description: डिज़ाइनर में जोड़े फ़िल्टर सब true होने चाहिए। SAQL पर जाएँ, दो शर्तों को brackets में रखें, बीच में or लिखें और चार्ट पर लौटें।
lang: hi
section: saql
number: 4
slug: how-to-filter-with-or
nav: OR से फ़िल्टर
icon: split
permalink: "/hi/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: फ़िल्टर and से जुड़ते हैं
- at: 694
  label: SAQL mode खोलें
- at: 733
  label: brackets और or जोड़ें
- at: 761
  label: चार्ट पर लौटें
questions:
- q: SAQL में or का symbol क्या है?
  a: दो vertical bar। शब्द or भी लिख सकते हैं। and के लिए दो ampersand या शब्द and लें।
- q: or के दोनों तरफ़ के आस-पास brackets क्यों लगाते हैं?
  a: उनके बिना and से जुड़ी शर्त सिर्फ़ एक तरफ़ की हो सकती है। brackets पक्का करते हैं कि जैसे date फ़िल्टर दोनों पर लगे।
snippets:
- title: ग्राहक या नया बिज़नेस, इस साल
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
डिज़ाइनर में क्वेरी के सारे फ़िल्टर "and" से जुड़ते हैं। यूज़र कुछ और माँग सकता है: वे account जो ग्राहक हैं, **या** वे डील जो नया बिज़नेस हैं।

यह सबसे छोटे काम के SAQL बदलावों में से है:

1. चार्ट को सारे फ़िल्टर के साथ क्लिक करके बनाएँ।
2. SAQL mode पर जाएँ।
3. filter लाइन ढूँढें। दोनों शर्तों को brackets में रखें।
4. उनके बीच का शब्द `or` करें, या `||` लगाएँ।
5. क्वेरी चलाएँ और चार्ट पर लौटें।

क्वेरी में अपने फ़िल्टर वाले दो कॉलम हों, तो दोनों बदलें। एक भूलें, तो कॉलम अलग चीज़ें गिनते हैं और किसी को पता नहीं चलता।

date फ़िल्टर brackets के बाहर रखें। वह हर हाल में true होना चाहिए।

दोनों शर्तें एक ही फ़ील्ड की हों, तो इसमें से कुछ नहीं चाहिए। कई वैल्यू वाला साधारण फ़िल्टर पहले से "इनमें से एक" का मतलब रखता है।
