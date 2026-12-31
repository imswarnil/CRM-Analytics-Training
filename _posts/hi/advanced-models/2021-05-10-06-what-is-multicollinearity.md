---
title: Multicollinearity क्या है? सेल्स डेटा के साथ उदाहरण
nav: Multicollinearity
description: हर account executive एक रीजन में काम करता है, इसलिए दोनों कॉलम एक ही बात बताते हैं। लेंस से देखें कि इससे मॉडल के असर अविश्वसनीय कैसे होते हैं।
lang: hi
section: advanced-models
number: 6
slug: what-is-multicollinearity
icon: copy
permalink: "/hi/advanced-models/what-is-multicollinearity/"
video: OIrIw3kVJ9c
start: 719.9
end: 884.2
moments:
- at: 719
  label: एक मज़बूत नई इनसाइट
- at: 763
  label: एक executive इतना अच्छा क्यों करता है
- at: 811
  label: 100% वाला सुराग
- at: 824
  label: लेंस से जाँचें
- at: 849
  label: इस समस्या का नाम है
questions:
- q: Multicollinearity क्या है?
  a: दो या ज़्यादा इनपुट कॉलम में लगभग एक ही जानकारी होना। मॉडल बता नहीं पाता कि असर किसका है, इसलिए प्रेडिक्शन अच्छा होने पर भी अलग-अलग coefficient अस्थिर हो जाते हैं।
- q: मॉडल ट्रेन करने से पहले इसे कैसे ढूँढेंगे?
  a: लेंस को दोनों कॉलम से ग्रुप करें। अगर एक कॉलम की हर वैल्यू दूसरे की सिर्फ़ एक वैल्यू के साथ दिखे, तो वे overlap करते हैं। नंबरों के लिए उनका correlation जाँचें।
snippets:
- title: क्या हर executive सिर्फ़ एक रीजन में बेचता है?
  lang: saql
  code: |
    q = load "Opportunities_Appended";
    q = group q by ('Account_Executive', 'Region');
    q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
    q = order q by ('Account_Executive' asc, 'Deals' desc);
    q = limit q 2000;
---
नई स्टोरी में account executive का एक अच्छा चार्ट है। सबसे ज़्यादा डील वाले लोग औसत से ऊपर भी हैं, और उनमें से एक, McKenzie, बाकियों से 12% बेहतर है। उसका why चार्ट कहता है कि यह ज़्यादातर बस वही है।

फिर एक सुराग मिलता है। Germany सारी रो का 18% है, पर McKenzie की रो का 100%। वह सिर्फ़ वहीं बेचती है।

यह देखने के लिए कि क्या सबके साथ ऐसा है, एक लेंस बनाएँ:

1. डेटासेट को Analytics Studio में खोलें।
2. account executive से ग्रुप किया बार चार्ट बनाएँ।
3. दूसरे ग्रुप के रूप में region जोड़ें।

हर व्यक्ति का एक रीजन है। एक रीजन में कई लोग हैं। इसलिए व्यक्ति से रीजन पहले ही पता चल जाता है, और दोनों कॉलम एक ही जीत को समझाने के लिए लड़ रहे हैं। इसीलिए Germany का असर इतना बदल गया।

एक रखें। बाज़ार के हिसाब से योजना के लिए region बेहतर है। coaching के लिए account executive बेहतर है, पर लोगों के नौकरी बदलने पर वह जल्दी पुराना होगा।
