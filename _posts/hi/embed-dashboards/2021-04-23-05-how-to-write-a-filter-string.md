---
title: एम्बेड डैशबोर्ड का filter string syntax कैसे लिखें
description: 'एम्बेड किए CRM Analytics डैशबोर्ड का filter string हाथ से लिखें: डेटासेट का नाम, फ़ील्ड, ऑपरेटर और रिकॉर्ड वैल्यू, एक या कई डेटासेट के लिए।'
lang: hi
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: filter string syntax
icon: braces
permalink: "/hi/embed-dashboards/how-to-write-a-filter-string/"
video: keuwXKOcp1g
start: 643.4
end: 773.1
moments:
- at: 643
  label: 'दोहराव: रखें, फ़िल्टर करें, दोहराएँ'
- at: 671
  label: रिकॉर्ड पेज या अलग टैब
- at: 708
  label: हाथ से लिखने का syntax
- at: 727
  label: Lightning और Classic में कोट्स
- at: 750
  label: दूसरा डेटासेट जोड़ें
questions:
- q: एम्बेड किए डैशबोर्ड के filter string में कौन से हिस्से चाहिए?
  a: डेटासेट का API name, उस डेटासेट का फ़ील्ड, एक ऑपरेटर, और रिकॉर्ड की वैल्यू, जैसे $Id। datasets ऑब्जेक्ट में हर डेटासेट की अपनी एंट्री होती है।
- q: string में filter और selection में क्या फ़र्क है?
  a: filter बाकी सारी रो हटा देता है, इसलिए यूज़र सिर्फ़ वही डेटा देखता है। selection ऐसे डैशबोर्ड पर वैल्यू को हाइलाइट करता है जिसमें पूरा डेटा रहता है, इसलिए यूज़र उसे बदल सकता है।
snippets:
- title: एक डेटासेट, Lightning पेज
  lang: text
  code: "{'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}\n"
- title: दो डेटासेट, Lightning पेज
  lang: text
  code: |
    {'datasets': {
      'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
      'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
    }}
---
पहले दोहराव: कंपोनेंट को पेज पर रखें, डैशबोर्ड चुनें, और हर डेटासेट के लिए एक फ़िल्टर जोड़ें। आप डैशबोर्ड को ऐप में उसका अपना टैब भी दे सकते हैं, पर तब फ़िल्टर करने के लिए कोई रिकॉर्ड नहीं होता।

ज़्यादातर समय फ़िल्टर बिल्डर काफ़ी है। **filter string** तब चाहिए जब बिल्डर आपकी बात नहीं कह सकता। इसके चार हिस्से हैं:

1. डेटासेट का API name
2. उस डेटासेट का फ़ील्ड
3. ऑपरेटर
4. रिकॉर्ड की वैल्यू, डॉलर साइन के साथ लिखी, जैसे `$Id`

और डेटासेट के लिए, पहले वाले के बंद square bracket के बाद कॉमा लगाएँ और अगले को उसी तरह, उन्हीं curly brackets के अंदर लिखें।

गलती लगभग हमेशा छोटी होती है: कोई गायब ब्रैकेट, API name की जगह लेबल, या गलत कोट्स। वीडियो में Lightning में सिंगल कोट्स और Classic में डबल कोट्स इस्तेमाल हुए हैं। पहले एक डेटासेट से बनाएँ, टेस्ट करें, फिर अगला जोड़ें।
