---
title: बार चार्ट पर conditional formatting से gradient रंग
nav: बार के gradient रंग
description: industry के हिसाब से amount का चार्ट बनाएँ, उसे डार्क डैशबोर्ड से मिलाएँ, legend हटाएँ और बार को हल्के से गहरे gradient से रंगें।
lang: hi
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/hi/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: industry के हिसाब से amount
- at: 592
  label: चार्ट और उसकी क्वेरी जोड़ें
- at: 626
  label: डार्क theme और कोई legend नहीं
- at: 646
  label: बार को gradient से रंगें
questions:
- q: gradient कब और bins कब इस्तेमाल करते हैं?
  a: gradient किसी वैल्यू का ज़्यादा या कम दिखाता है, बिना उसे परखे। bins तय सीमाओं के लिए हैं, जैसे टारगेट से नीचे और टारगेट पर।
- q: पहले क्वेरी बनाए बिना चार्ट कैसे जोड़ते हैं?
  a: canvas पर एक चार्ट विजेट खींचें और उसके बीच वाले chart बटन पर क्लिक करें। क्वेरी वहीं बनाएँ, और वह विजेट से जुड़ जाती है।
---
gradient हर बार को उसकी वैल्यू के हिसाब से रंगता है। amount जितना ज़्यादा, रंग उतना गहरा। आपको कोई सीमा तय नहीं करनी पड़ती।

1. canvas पर एक चार्ट विजेट खींचें और उसके बीच वाले chart बटन पर क्लिक करें।
2. industry से ग्रुप करें और amount का sum लें। बार सॉर्ट करें, फिर Done चुनें।
3. विजेट को टाइटल दें, जैसे "Amount by Industry"।
4. डार्क theme और डार्क बैकग्राउंड चुनें, ताकि चार्ट डार्क डैशबोर्ड पर जँचे।
5. legend छिपाएँ। बार क्या दिखाते हैं, यह टाइटल पहले ही बता देता है।
6. **Conditional Formatting** खोलें, उसे amount के sum पर लगाएँ और bins की जगह gradient चुनें।
7. सेव करें और प्रीव्यू में जाँचें।

gradient सिर्फ़ ज़्यादा या कम बताता है। अच्छा या बुरा नहीं बताता। अगर कोई टारगेट है, तो लेबल वाले bins इस्तेमाल करें।
