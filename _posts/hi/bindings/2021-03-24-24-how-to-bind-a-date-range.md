---
title: 'asDateRange: SAQL में date range बाइंड करें'
description: यूज़र को toggle में अपने date विकल्प दें और asDateRange से शुरू और अंत SAQL क्वेरी को भेजें, उन range के लिए जो date विजेट नहीं देता।
lang: hi
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: Date range
icon: calendar-clock
permalink: "/hi/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: फ़िल्टर में date parts मिलाएँ
- at: 1049
  label: टेक्स्ट विजेट में तारीख़ दिखाएँ
- at: 1079
  label: date range वाली custom query
- at: 1107
  label: सीखने के लिए और उदाहरण
questions:
- q: asDateRange को इनपुट में क्या चाहिए?
  a: लिस्ट में एक शुरू और एक अंत। वे current year और current day जैसी relative dates या तय तारीख़ें हो सकती हैं। एक null हो, तो उस तरफ़ range खुली रहती है।
- q: इनपुट null हो तो asDateRange का क्या होता है?
  a: वह ऐसी शर्त लिखता है जो सारी तारीख़ें मान लेती है, इसलिए क्वेरी फ़िल्टर नहीं होती।
snippets:
- title: शुरू और अंत वाले विकल्प
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: SAQL क्वेरी में फ़िल्टर
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: Date range filters
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
date विजेट ज़्यादातर ज़रूरतें पूरी करता है। कभी यूज़र आपकी अपनी range वाले कुछ बटन चाहते हैं, जैसे "इस साल अब तक" और "अगले 30 दिन"।

इसे custom query और SAQL क्वेरी से बनाएँ:

1. custom query में हर विकल्प को लेबल और वैल्यू का जोड़ा दें: शुरू और अंत।
2. उसे toggle के रूप में दिखाएँ।
3. SAQL क्वेरी में `asDateRange` से फ़िल्टर बाइंड करें। उसका argument तारीख़ है, जो साल, महीने और दिन के फ़ील्ड से लिखी जाती है।

range में पहला और आख़िरी दिन शामिल होता है। "आज तक सब कुछ" के लिए एक तरफ़ खाली (`null`) छोड़ें।

पहले देखें कि क्या यह काम डेटा में होना चाहिए। अगर वही बकेट कई डैशबोर्ड पर चाहिए, तो रेसिपी में फ़ील्ड बनाएँ। फिर साधारण फ़िल्टर बाकी कर देता है, और सँभालने को कोई बाइंडिंग नहीं।

टेक्स्ट विजेट में date group दिखाने के लिए tilde सहित पूरे फ़ील्ड नाम के साथ `cell` और `asString` लगाएँ।
