---
title: Change sets से डैशबोर्ड प्रोडक्शन में कैसे ले जाएँ
nav: Change sets
description: Change sets CRM Analytics डैशबोर्ड को sandbox से प्रोडक्शन ले जाने का आसान तरीका हैं। जानें कि Metadata API में क्या हाथ से ठीक करना पड़ता है।
lang: hi
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: "/hi/go-live/how-to-move-dashboards-with-change-sets/"
video: "-_XMAbPTbW4"
start: 15.2
end: 124.3
moments:
- at: 15
  label: अपना काम ले जाने के तरीके
- at: 38
  label: डेटासेट Id अलग होती हैं
- at: 78
  label: डेटासेट XMD साथ ले जाएँ
- at: 90
  label: Conditional formatting अलग है
questions:
- q: डैशबोर्ड sandbox में चलता है, पर उसका JSON प्रोडक्शन में कॉपी करने पर एरर आता है। क्यों?
  a: JSON में sandbox वाले डेटासेट की Id हो सकती है। प्रोडक्शन में उसी डेटासेट की Id दूसरी होती है, इसलिए उसे बदलना पड़ता है।
- q: आपने डैशबोर्ड और उसका डेटाफ़्लो डिप्लॉय किया, पर चार्ट खाली हैं। क्या बाकी है?
  a: प्रोडक्शन में डेटा सिंक और डेटाफ़्लो या रेसिपी चलाएँ। डिप्लॉयमेंट परिभाषाएँ ले जाता है, डेटासेट की रो नहीं।
links:
- title: 'Salesforce Developers: XMD की packaging से जुड़ी बातें'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
आपने sandbox में डैशबोर्ड बनाया और उसे प्रोडक्शन में चाहते हैं। इसके दो आम तरीके हैं।

**Change sets** ज़्यादातर टीम के लिए सुरक्षित विकल्प हैं। आप Setup में एसेट चुनते हैं, अपलोड करते हैं और दूसरे ऑर्ग में डिप्लॉय करते हैं। अपलोड से पहले dependencies देखें, क्योंकि डेटासेट और उसे भरने वाले जॉब के बिना डैशबोर्ड किसी काम का नहीं।

**Metadata API** या कॉपी किया हुआ JSON आपको ज़्यादा कंट्रोल देता है और हाथ से ठीक करने का ज़्यादा काम भी:

- डैशबोर्ड JSON में डेटासेट Id हो सकती हैं। प्रोडक्शन में Id अलग होती है, इसलिए उसे ढूँढकर बदलें।
- डेटासेट का XMD, जिसमें लेबल, फ़ॉर्मेट और रंग हैं, भी ले जाना पड़ता है।
- डैशबोर्ड के अपने XMD में conditional formatting रहती है। उसे भूल गए, तो डैशबोर्ड चलता है पर रंग गायब हो जाते हैं।

दोनों में से कोई तरीका डेटा नहीं ले जाता। डिप्लॉयमेंट के बाद प्रोडक्शन में सिंक और रेसिपी या डेटाफ़्लो चलाएँ।

ऐप शेयर करने से पहले प्रोडक्शन में हर डेटासेट का security predicate जाँचें।
