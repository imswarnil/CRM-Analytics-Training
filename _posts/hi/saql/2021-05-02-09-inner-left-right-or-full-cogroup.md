---
title: 'SAQL cogroup: inner, left, right या full?'
description: कुछ महीनों में डील हैं पर case नहीं, कुछ में सिर्फ़ case। सही cogroup टाइप चुनें, और coalesce से किसी महीने का नाम या वैल्यू न खोने दें।
lang: hi
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right या full
icon: git-compare
permalink: "/hi/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: साल और महीने पर मिलाएँ
- at: 1754
  label: गायब महीनों वाला उदाहरण
- at: 1793
  label: full हर महीना रखता है
- at: 1824
  label: project की तारीख़ें तय करती हैं
- at: 1884
  label: चलाएँ और combo चार्ट लें
- at: 1946
  label: दो चार्ट काफ़ी हो सकते हैं
questions:
- q: left, right या full के बिना cogroup से क्या मिलता है?
  a: inner cogroup। सिर्फ़ दोनों stream में मौजूद ग्रुप रहते हैं, बाकी हट जाते हैं।
- q: full cogroup के बाद कुछ रो में महीना नहीं है। क्यों?
  a: आपने महीना एक stream से project किया, और ये ग्रुप सिर्फ़ दूसरी में हैं। जिस stream में हो उससे महीना लेने को coalesce लगाएँ।
snippets:
- title: दोनों तरफ़ का हर महीना रखें
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'SAQL guide: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
दो डेटासेट में एक जैसे महीने कम ही होते हैं। सोचें कि डील जनवरी से अप्रैल में हैं और case मार्च से जून में। पहले फ़ील्ड के बाद का शब्द तय करता है कि क्या रहे:

- कुछ नहीं: सिर्फ़ मार्च और अप्रैल, वे महीने जो दोनों में हैं
- **left**: पहले डेटासेट के सारे महीने
- **right**: दूसरे डेटासेट के सारे महीने
- **full**: सभी छह महीने

फिर दूसरा चुनाव आता है जो लोग भूलते हैं: कौन सी तारीख़ दिखाएँ। उदाहरण `full` लेता है पर महीना सिर्फ़ opportunity से लेता है। तब सिर्फ़ case वाले महीनों की अपनी तारीख़ नहीं होती। एक्सिस पर सभी छह चाहिए, तो `coalesce` से किसी भी तरफ़ से महीना लें।

गायब जोड़ null है। अगर ज़ीरो ईमानदार जवाब हो, तो वहाँ भी `coalesce` लगाएँ।

क्या एक चार्ट ज़रूरी भी है? एक के ऊपर एक दो चार्ट वही कहानी बताते हैं, SAQL नहीं चाहिए, और हर एक के अपने फ़िल्टर हो सकते हैं।
