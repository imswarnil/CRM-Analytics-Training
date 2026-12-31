---
title: Date फ़िल्टर में साल और दिन कैसे मिलाएँ
description: relative date फ़िल्टर दोनों सिरों पर एक unit लेता है। साल की शुरुआत से आज से कुछ दिन पहले तक जाने को डैशबोर्ड JSON में उसे एडिट करें।
lang: hi
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: date unit मिलाएँ
icon: calendar-cog
permalink: "/hi/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: date फ़िल्टर क्या देता है
- at: 1310
  label: वह range जो यह नहीं बना सकता
- at: 1340
  label: मिलता-जुलता फ़िल्टर बनाएँ
- at: 1356
  label: JSON में नंबर बदलें
- at: 1398
  label: अपनी तारीख़ों से टेस्ट करें
questions:
- q: relative date फ़िल्टर में ["year", 0] और ["day", -30] का क्या मतलब है?
  a: पहला मौजूदा साल है और दूसरा 30 दिन पहले का दिन। ज़ीरो मौजूदा अवधि है, minus पीछे जाता है और plus आगे।
- q: क्या date unit मिलाने का इकलौता तरीका JSON एडिट करना है?
  a: नहीं। SAQL में "current year" से "30 days ago" तक की range लिख सकते हैं। JSON बदलाव क्वेरी को compact रूप में रखता है।
snippets:
- title: JSON फ़िल्टर की दो जोड़ियाँ
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: वही range SAQL में
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'SAQL guide: समय पर आधारित फ़िल्टर'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
फ़िल्टर विंडो में relative date के साथ दोनों सिरे आम तौर पर एक ही unit लेते हैं: साल से साल, तिमाही से तिमाही। एक अपवाद है आज पर खत्म होने वाली range। आप "इस साल की शुरुआत से 30 दिन पहले तक" नहीं चुन सकते।

क्वेरी दोबारा लिखे बिना भी यह पा सकते हैं:

1. क्वेरी बनाएँ और सबसे करीबी फ़िल्टर चुनें, current year से आज तक।
2. क्वेरी को ऐसा नाम दें जो दोबारा ढूँढ सकें।
3. डैशबोर्ड JSON खोलें और नाम सर्च करें।
4. filter में आपको दो जोड़ियाँ दिखती हैं, हर एक में unit और नंबर। ज़ीरो का मतलब मौजूदा है।
5. दूसरा नंबर -30 करें, या unit को quarter या month करें।
6. Done चुनें और चार्ट जाँचें।

खाली चार्ट हमेशा गलती नहीं होती। प्रैक्टिस ऑर्ग का डेटा पुराना हो सकता है, और तब कोई रिकॉर्ड range में नहीं आता। एरर ढूँढने से पहले चौड़ी range आज़माएँ।
