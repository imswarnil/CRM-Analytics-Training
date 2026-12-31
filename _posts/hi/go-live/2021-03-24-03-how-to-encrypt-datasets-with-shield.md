---
title: Shield से डेटासेट एन्क्रिप्ट कैसे करें
nav: Shield से एन्क्रिप्ट करें
description: कंपनी के पास Salesforce Shield हो तो डेटासेट at rest एन्क्रिप्ट हो सकते हैं। उनकी अपनी key होती है, और पुरानी key पुराने डेटासेट पढ़ने को रहती है।
lang: hi
section: go-live
number: 3
slug: how-to-encrypt-datasets-with-shield
icon: lock
permalink: "/hi/go-live/how-to-encrypt-datasets-with-shield/"
video: "-_XMAbPTbW4"
start: 209.7
end: 260.8
moments:
- at: 209
  label: Shield चाहिए
- at: 231
  label: डेटासेट के लिए अलग key
- at: 245
  label: key बदलने पर क्या होता है
questions:
- q: क्या Shield एन्क्रिप्शन तय करता है कि यूज़र को कौन सी रो दिखें?
  a: नहीं। यह स्टोर किए डेटा को फ़ाइलों तक पहुँच जाने वाले से बचाता है। यूज़र क्या देखते हैं, यह अब भी परमिशन, ऐप शेयरिंग और security predicate तय करते हैं।
- q: नई एन्क्रिप्शन key बनाने पर पुराने डेटासेट का क्या होता है?
  a: पुरानी key archive होती है, डिलीट नहीं, इसलिए उससे एन्क्रिप्ट किए डेटासेट पढ़े जा सकते हैं। नया डेटा नई key से एन्क्रिप्ट होता है।
links:
- title: 'Trailhead: Shield Platform Encryption से शुरुआत'
  url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
कुछ कंपनियों, जैसे बैंक और अस्पताल, को स्टोर किया डेटा अपने कंट्रोल वाली key से एन्क्रिप्ट करना पड़ता है। CRM Analytics डेटासेट के लिए **Shield Platform Encryption** से यह सपोर्ट करता है, जो Salesforce का पेड प्रोडक्ट है।

Shield के साथ आप Setup में Analytics के लिए key बनाते हैं। वह आपके साधारण Salesforce फ़ील्ड की key से अलग है, इसलिए एक चालू करने से दूसरी चालू नहीं होती।

आप बाद में key बदल सकते हैं। मान लें दस डेटासेट पुरानी key से लिखे गए। वह archive में रहती है, इसलिए दसों अब भी खुलते हैं। बदलाव के बाद लिखा डेटा नई key इस्तेमाल करता है। जब तक किसी डेटासेट को पुरानी key चाहिए, उसे कभी destroy न करें, क्योंकि key के बिना वह डेटा पढ़ा नहीं जा सकता।

एन्क्रिप्शन और एक्सेस को न मिलाएँ। एन्क्रिप्शन स्टोरेज में फ़ाइलों को बचाता है। जो यूज़र डेटासेट खोल सकता है, उसे साधारण, पढ़ने लायक वैल्यू दिखती हैं। यूज़र से रो छिपाने के लिए अब भी शेयरिंग या security predicate चाहिए।
