---
title: रेसिपी में बदलाव को Up या Down लेबल दें
nav: बढ़ा या घटा
description: वैल्यू की तुलना पिछली रो से करें, बदलाव को Up, Down या No change लेबल दें, और पहली रो सँभालें, जिसकी तुलना को कुछ नहीं।
lang: hi
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/hi/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: पिछली रो से अंतर
- at: 966
  label: up या down के लिए case
- at: 1019
  label: फ़ील्ड नाम का एरर ठीक करें
- at: 1032
  label: null को गलत लेबल मिलता है
- at: 1044
  label: पहले null जाँचें
- at: 1081
  label: आउटपुट जोड़ें और चलाएँ
questions:
- q: case statement में null जाँच सबसे पहले क्यों होनी चाहिए?
  a: पहली true शर्त जीतती है, और null से तुलना कभी true नहीं होती। जाँच के बिना वे रो else में गिरती हैं और गलत लेबल पाती हैं।
- q: पिछले स्नैपशॉट से जिनका amount गिरा, वे opportunity कैसे ढूँढेंगे?
  a: हर amount की तुलना amount के lag से करें, opportunity से partition और तारीख़ से क्रम देकर। नतीजा फ़ील्ड में सेव करें और उस पर फ़िल्टर करें।
snippets:
- title: बदलाव को लेबल दें (Multiple row formula चालू)
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
पिछली रो पढ़ सकते हैं, तो आप बता सकते हैं कि क्या हुआ: amount बढ़ा या घटा?

फिर **Multiple row formula** लें, वही partition और क्रम के साथ। ये जाँच वाला `case` लिखें, इसी क्रम में:

1. पहले कोई रो नहीं: "N/A"।
2. मौजूदा amount ज़्यादा: "Up"।
3. मौजूदा amount कम: "Down"।
4. बाकी सब: "No change"।

null जाँच पहले होनी चाहिए। वीडियो शुरू में इसे छोड़ देता है, और हर डील की पहली रो को लेबल मिल जाता है जबकि तुलना को कुछ नहीं।

दिशा से भी सावधान रहें। स्क्रीन का फ़ॉर्मूला पिछले amount से मौजूदा घटाता है। वह ज़ीरो से कम हो, तो amount **बढ़ा**, पर वीडियो उसे down लेबल देता है। snippet की तरह दोनों वैल्यू की सीधी तुलना में गलती करना कठिन है।

यहाँ फ़ॉर्मूले में फ़ील्ड के नाम case sensitive हैं, इसलिए "Amount" की जगह "amount" से एरर आया। नाम लिस्ट से चुनें।

चलाने से पहले तीन रो हाथ से जाँचें।
