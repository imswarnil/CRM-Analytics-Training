---
title: 'Security predicate syntax: कोट्स और स्पेस'
nav: Predicate syntax
description: फ़ील्ड के लिए सिंगल कोट्स, वैल्यू के लिए डबल कोट्स, ऑपरेटर के दोनों तरफ़ स्पेस। वे syntax नियम जो predicate की एरर रोकते हैं।
lang: hi
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: "/hi/security/how-to-write-a-security-predicate/"
video: bMAmFPI1qLY
start: 603.5
end: 674.8
moments:
- at: 603
  label: role path कैसा दिखता है
- at: 632
  label: स्पेस, कोट्स और escape
- at: 645
  label: security guide ढूँढें
questions:
- q: predicate 'Amount'>100 फ़ेल क्यों होता है?
  a: ऑपरेटर के दोनों तरफ़ कम से कम एक स्पेस होना चाहिए। सही रूप है 'Amount' > 100।
- q: यूज़र के डेटासेट देखने से पहले security predicate कैसे टेस्ट करेंगे?
  a: अलग-अलग तरह के यूज़र से लॉग इन करें, जैसे सेल्स वाला, मैनेजर और बिना रिकॉर्ड वाला, और उनकी रो की गिनती की तुलना Salesforce से करें।
snippets:
- title: वही predicate दो जगहों पर
  lang: text
  code: |
    On the dataset's edit page:
    'OwnerId' == "$User.Id"

    Inside dataflow JSON:
    "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
- title: ब्रैकेट वाली दो शर्तें
  lang: text
  code: '(''Amount'' > 4000 || ''StageName'' == "Closed Won") && ''Region'' == "EMEA"

    '
links:
- title: 'Salesforce: Analytics security guide (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Predicate छोटे होते हैं, और एक अक्षर कम होने से टूट जाते हैं। ये नियम सबसे ज़रूरी हैं:

- फ़ील्ड का नाम **सिंगल कोट्स** में, टेक्स्ट वैल्यू **डबल कोट्स** में।
- `==`, `>`, `&&` और `||` के दोनों तरफ़ **स्पेस** रखें।
- पूरा expression **case-sensitive** है: फ़ील्ड के नाम और वैल्यू।
- इसमें ज़्यादा से ज़्यादा 5,000 अक्षर हो सकते हैं।
- नाम के अंदर apostrophe के पहले backslash चाहिए।

डेटाफ़्लो के JSON में predicate लिखते समय वह ऐसे टेक्स्ट के अंदर होता है जिस पर पहले से डबल कोट्स हैं। वहाँ अंदर वालों को backslash चाहिए। डेटासेट के edit पेज पर नहीं, इसलिए एक जगह से दूसरी जगह कॉपी की लाइन को बदलना पड़ता है।

सेव करते समय गलती हमेशा नहीं बताई जाती। हो सकता है यूज़र ही पहले उसे देखें, हर चार्ट पर एरर के रूप में। इसलिए हर बदलाव के तुरंत बाद डेटासेट पर लेंस खोलें।

ऑपरेटर की पूरी लिस्ट Salesforce की security guide के आख़िर में है।
