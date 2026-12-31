---
title: डैशबोर्ड पर कस्टम tooltip और chart marker
nav: Tooltip और marker
description: बार को gradient से रंगें, तय करें कि tooltip क्या दिखाए, उसमें अपना टेक्स्ट लिखें, और ध्यान माँगने वाले बार पर chart marker लगाएँ।
lang: hi
section: dashboards
number: 13
slug: how-to-customize-tooltips-and-markers
icon: message-square-text
permalink: "/hi/dashboards/how-to-customize-tooltips-and-markers/"
video: 947dd51bXE4
start: 565
end: 840
moments:
- at: 565
  label: industry के हिसाब से amount
- at: 638
  label: बार को gradient से रंगें
- at: 665
  label: tooltip क्या दिखाता है
- at: 704
  label: दिखाएँ, छिपाएँ या अपना टेक्स्ट लिखें
- at: 784
  label: chart marker जोड़ें
- at: 821
  label: marker खोलें और बंद करें
questions:
- q: gradient कब और bins कब इस्तेमाल करते हैं?
  a: gradient किसी वैल्यू का ज़्यादा या कम दिखाता है, बिना उसे परखे। bins तय सीमाओं के लिए हैं, जैसे टारगेट से नीचे और टारगेट पर।
- q: पेज पर टेक्स्ट जोड़े बिना नंबर कैसे समझाएँगे?
  a: समझ को कस्टम tooltip में रखें, या जब किसी खास बार पर ऐसा कमेंट चाहिए जो सबको दिखे, तो chart marker लगाएँ।
---
बिना ज़्यादा जगह लिए चार्ट में ज़्यादा कहने के तीन तरीके। उदाहरण industry के हिसाब से amount का बार चार्ट है।

**Gradient।** विजेट की conditional formatting में bins की जगह gradient चुनें। amount जितना ज़्यादा, रंग उतना गहरा। कोई सीमा नहीं चाहिए।

**Tooltip।** यह वह बॉक्स है जो माउस बार पर होने पर दिखता है। विजेट properties में चुनें कि वह कौन से ग्रुप और मेज़र दिखाए, और खाली वैल्यू दिखाए या नहीं। आप फ़ील्ड वाला अपना वाक्य भी लिख सकते हैं, जैसे opportunity का नाम और उसके बाद amount। ऐसा करें, तो स्टैंडर्ड लाइनें छिपाएँ। वरना बॉक्स हर बात दो बार कहता है।

**Chart marker।** चार्ट के markers एडिट करें, कोई बार चुनें और तय करें कि मैसेज क्या दिखाए। वहाँ एक छोटा डॉट आता है। उसे लाल कर सकते हैं और किसी के खोलने तक टिमटिमाने दे सकते हैं।

marker एक-दो बार के लिए इस्तेमाल करें, और पुराने होने पर हटा दें।
