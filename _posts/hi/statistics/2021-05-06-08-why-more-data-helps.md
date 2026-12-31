---
title: 'Central limit theorem: ज़्यादा डेटा क्यों मदद करता है'
nav: Central limit theorem
description: significance टेस्ट के लिए आपके डेटा को bell curve नहीं चाहिए। देखें sample के average उसे क्यों बनाते हैं, और बड़े sample ज़्यादा सुरक्षित जवाब क्यों देते हैं।
lang: hi
section: statistics
number: 8
slug: why-more-data-helps
icon: waves
permalink: "/hi/statistics/why-more-data-helps/"
video: HqbInfF2-18
start: 1001.2
end: 1192.2
moments:
- at: 1001
  label: टेस्ट के बारे में आम गलती
- at: 1045
  label: कई sample के average
- at: 1086
  label: 5,000 sample से bell curve
- at: 1098
  label: दो peak के साथ आज़माएँ
- at: 1151
  label: छोटे और बड़े sample
questions:
- q: average के फ़र्क को टेस्ट करने से पहले क्या डेटा normally distributed होना चाहिए?
  a: नहीं। sample काफ़ी बड़ा हो, तो average खुद normal के करीब होता है, डेटा कैसा भी हो। extreme वैल्यू वाले छोटे sample में ज़्यादा सावधानी चाहिए।
- q: average की अनिश्चितता आधी करने को कितना और डेटा चाहिए?
  a: करीब चार गुना। standard error sample size के square root के साथ घटता है।
---
कई लोग सीखते हैं कि statistical टेस्ट सिर्फ़ bell आकार वाले डेटा पर चलते हैं। असली डेटा का वह आकार कम होता है, इसलिए अच्छी खबर है कि यह सच नहीं।

central limit theorem average के बारे में है। एक sample लें, उसका average लिखें, और कई बार दोहराएँ। वे average bell curve बनाते हैं, डेटा न बनाए तब भी।

वीडियो यह दो बार दिखाता है, हर बार 5,000 sample के साथ:

1. **सपाट डेटा**, जहाँ हर वैल्यू बराबर संभावित है।
2. **दो peak वाला डेटा**, जैसे ऐसा सर्वे जहाँ सिर्फ़ बहुत खुश और बहुत नाराज़ ग्राहक जवाब दें।

दोनों वही bell देते हैं। इसीलिए स्टोरी डेटा का आकार जाँचे बिना किसी शहर का average टेस्ट कर सकती है। sample काफ़ी बड़े होने चाहिए, और बहुत extreme वैल्यू फिर भी नतीजा बिगाड़ सकती हैं।

साइज़ दूसरे तरीके से भी मायने रखता है। छोटे sample में bell चौड़ी होती है, इसलिए असली average उसमें कहीं भी हो सकता है। बड़े sample में वह पतली हो जाती है। इसीलिए स्टोरी को जितनी अच्छी रो दे सकें, दें।
