---
title: 'SAQL union: दो कॉलम को रो में बदलें'
description: हर साल की एक stream एक जैसे फ़ील्ड नाम से बनाएँ और union से जोड़ें। नतीजे में साल का कॉलम होता है जो किसी भी चार्ट पर चलता है।
lang: hi
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: union से रो जोड़ें
icon: rows-3
permalink: "/hi/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: क्वेरी कैसे बनती है
- at: 804
  label: Stream और limit
- at: 846
  label: 'पहली stream: पिछला साल'
- at: 915
  label: हर बदलाव के बाद चलाएँ
- at: 952
  label: 'दूसरी stream: यह साल'
- at: 993
  label: union से जोड़ें
- at: 1053
  label: चार्ट पर लौटें
questions:
- q: SAQL में union क्या करता है?
  a: वह दो या ज़्यादा stream की रो एक के नीचे एक रखता है। stream में वही फ़ील्ड नाम और बनावट होनी चाहिए।
- q: SAQL क्वेरी कौन सी stream दिखाती है?
  a: आख़िरी। उसके ऊपर की stream रास्ते के स्टेप हैं, जिससे क्वेरी को हिस्सा-हिस्सा टेस्ट करना आसान होता है।
- q: union और cogroup में क्या फ़र्क है?
  a: union रो को एक के नीचे एक जोड़ता है। cogroup दो stream के ग्रुप को साझा फ़ील्ड पर मिलाता है और उनकी वैल्यू साथ-साथ रखता है।
snippets:
- title: दो stream, एक नतीजा
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'SAQL guide: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
क्वेरी पहले से last year और this year वाली एक रो लौटाती है। अब हर साल की एक छोटी stream बनाएँ।

1. पहली stream पिछला साल लेती है। वह साल के लिए टेक्स्ट फ़ील्ड और amount के लिए फ़ील्ड बनाती है।
2. दूसरी stream इस साल के लिए यही करती है, ठीक वही दो फ़ील्ड नाम के साथ।
3. `union` एक को दूसरे के नीचे रखता है।
4. आख़िर की limit अंतिम stream पर चलती है।

टेक्स्ट वैल्यू double quotes में होती हैं। फ़ील्ड नाम single quotes में। इन्हें मिलाने से एरर आता है।

हर नई लाइन के बाद क्वेरी चलाएँ। SAQL सिर्फ़ आख़िरी stream दिखाता है, इसलिए आप हर हिस्सा बनते हुए देखते हैं। वीडियो में limit लाइन का गलत stream नाम पुराना नतीजा लौटा देता है। कोई बदलाव कुछ करता न लगे, तो पहले यही जाँचें।

Done दबाने से पहले टेबल से वापस चार्ट टाइप पर बदलें। उसके बाद फ़िल्टर के बदलाव SAQL टेक्स्ट में करने होंगे।
