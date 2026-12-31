---
title: 'Security predicate: यूज़र को सिर्फ़ अपने रिकॉर्ड दिखें'
nav: सिर्फ़ अपने रिकॉर्ड
description: security predicate हर क्वेरी पर लगने वाला फ़िल्टर है। owner Id की तुलना लॉग इन यूज़र से करें और हर व्यक्ति सिर्फ़ अपनी रो देखता है।
lang: hi
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: "/hi/security/how-to-show-users-only-their-records/"
video: bMAmFPI1qLY
start: 280.2
end: 397.7
moments:
- at: 280
  label: predicate कहाँ रहता है
- at: 301
  label: sales ऐप से सीखें
- at: 326
  label: एक तय फ़िल्टर
- at: 338
  label: सिर्फ़ आपके अपने रिकॉर्ड
- at: 367
  label: किसे कौन सी रो दिखती है
questions:
- q: security predicate कैसे तय करता है कि यूज़र को कौन सी रो मिलें?
  a: यह डेटासेट पर सेव फ़िल्टर है जो हर क्वेरी में जुड़ता है। रो तभी लौटती है जब पूछने वाले यूज़र के लिए शर्त true हो।
- q: आपने डेटाफ़्लो में predicate बदला, पर डेटासेट पर कुछ नहीं बदला। क्यों?
  a: जॉब वाला predicate सिर्फ़ डेटासेट पहली बार बनते समय इस्तेमाल होता है। उसके बाद उसे डेटासेट पर ही एडिट करना पड़ता है।
snippets:
- title: सिर्फ़ owner को रो दिखती है
  lang: text
  code: '''OwnerId'' == "$User.Id"

    '
- title: 'तय फ़िल्टर: सबको एक देश दिखता है'
  lang: text
  code: '''BillingCountry'' == "Hungary"

    '
links:
- title: 'Salesforce: Analytics security guide (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
security predicate डेटासेट पर लगा ऐसा फ़िल्टर है जिसे कोई बंद नहीं कर सकता। डेटासेट पढ़ने वाले हर लेंस और डैशबोर्ड पर वह लगता है।

इसे देखने या बदलने के लिए डेटासेट एडिट करें और security predicate फ़ील्ड ढूँढें। अगर आपके पास Sales Analytics ऐप है, तो उसका कोई डेटासेट खोलें। उनमें चलते हुए उदाहरण मिलते हैं जिनसे आप सीख सकते हैं।

दो सीधे प्रकार हैं:

- **तय फ़िल्टर।** सबको सिर्फ़ कुछ रो दिखती हैं, जैसे एक देश की। यह कम होता है।
- **रिकॉर्ड ownership।** रो के `OwnerId` की तुलना लॉग इन व्यक्ति की Id से होती है। आपकी दो opportunity हैं तो दो दिखती हैं, और एक भी नहीं है तो कोई नहीं।

`$User.Id` वैल्यू क्वेरी चलते समय हर यूज़र के लिए भरी जाती है, इसलिए एक लाइन सबके लिए काम करती है।

एक जाल: डेटासेट बन चुका हो, तो रेसिपी या डेटाफ़्लो में नए predicate का कोई असर नहीं होता। उसे डेटासेट पर बदलें, और जॉब में भी।
