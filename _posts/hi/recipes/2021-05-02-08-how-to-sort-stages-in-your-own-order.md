---
title: रेसिपी से stage अपने क्रम में सॉर्ट करें
nav: अपना सॉर्ट क्रम
description: चार्ट stage के नाम A से Z सॉर्ट करते हैं। case फ़ॉर्मूले से हर stage के आगे नंबर लगाएँ, और funnel आपके सेल्स प्रोसेस पर चलेगा।
lang: hi
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/hi/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: stage के लिए A से Z क्यों गलत है
- at: 1465
  label: custom formula खोलें
- at: 1479
  label: हर stage की एक लाइन लिखें
- at: 1529
  label: else बाकी stage पकड़ता है
- at: 1569
  label: नया कॉलम जाँचें
questions:
- q: चार्ट पर सेल्स stage प्रोसेस के क्रम में कैसे दिखाएँगे?
  a: रेसिपी में ऐसा फ़ील्ड बनाएँ जो हर stage नाम के आगे नंबर लगाए, फिर उस फ़ील्ड से ग्रुप और सॉर्ट करें।
- q: stage नाम के आगे 1 की जगह 01 क्यों लिखें?
  a: फ़ील्ड टेक्स्ट है, इसलिए अक्षर-दर-अक्षर सॉर्ट होता है। दस या ज़्यादा वैल्यू हों, तो "10", "2" से पहले आएगा। दो अंक इससे बचाते हैं।
snippets:
- title: आगे नंबर वाली stage
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
funnel पहली stage से आख़िरी तक चलना चाहिए। चार्ट आपका सेल्स प्रोसेस नहीं जानता, इसलिए वह अक्षर या साइज़ से सॉर्ट करता है।

इलाज है नाम के आगे पोज़िशन वाला नया टेक्स्ट फ़ील्ड: "01 - Prospecting", "02 - Qualification" वगैरह। उस फ़ील्ड को A से Z सॉर्ट करने पर हर जगह सही क्रम मिलता है।

1. stage कॉलम चुनें और **Custom Formula** खोलें।
2. हर stage के लिए एक `when` वाला `case` लिखें। फ़ील्ड का API name, `StageName`, लें, लेबल नहीं।
3. जो आपने नहीं लिखा उसके लिए `else` जोड़ें।
4. आउटपुट टाइप text रखें, फ़ील्ड को नाम दें और Apply पर क्लिक करें।

stage के नाम Salesforce Setup से कॉपी करें। एक अक्षर भी अलग हो, तो रो `else` में चली जाती हैं।

कमज़ोर बिंदु रखरखाव है। कोई अगले साल stage जोड़े, तो रेसिपी एडिट करने तक वह "Other" में गिरती है। वहाँ साफ़ लेबल रखें, जैसे "99 - Not mapped", ताकि कमी आसानी से दिखे।
