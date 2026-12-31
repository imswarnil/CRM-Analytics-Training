---
title: Number विजेट और polar gauge KPI कैसे जोड़ें
nav: Number और polar gauge
description: polar gauge और number विजेट से KPI की लाइन पूरी करें। लंबे नंबर छोटे करें और टोटल लिमिट से नीचे हो तो टेक्स्ट लाल करें।
lang: hi
section: dashboards
number: 17
slug: how-to-add-a-kpi-gauge
icon: hash
permalink: "/hi/dashboards/how-to-add-a-kpi-gauge/"
video: 947dd51bXE4
start: 1125.3
end: 1244.0
moments:
- at: 1125
  label: polar gauge जोड़ें
- at: 1157
  label: number विजेट जोड़ें
- at: 1181
  label: external amount का जोड़
- at: 1193
  label: टाइटल और छोटा नंबर
- at: 1206
  label: नियम से नंबर को रंग दें
questions:
- q: number विजेट 1.2M दिखाता है पर फ़ाइनेंस को सही आँकड़ा चाहिए। क्या कर सकते हैं?
  a: छोटा फ़ॉर्मेट बंद करें, या उनसे कहें कि व्यू मोड में नंबर पर माउस रखें, जहाँ सही वैल्यू दिखती है।
- q: डैशबोर्ड के ऊपर कितने KPI रखेंगे?
  a: सिर्फ़ वे जो किसी फ़ैसले तक ले जाते हैं, आम तौर पर तीन से पाँच। इससे ज़्यादा हों तो लोग एक भी नहीं पढ़ते।
links:
- title: 'Trailhead: दमदार डैशबोर्ड जल्दी बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
ट्रेंड के बगल में दो और संकेतक आते हैं।

**Polar gauge**

1. एक चार्ट खींचें, उसे छोटा करें और उसकी क्वेरी खोलें।
2. बिना ग्रुप के रो की गिनती रखें।
3. सुझाए चार्ट में से polar gauge चुनें।

**Number**

1. number विजेट खींचें और क्वेरी बनाने के लिए उसके बीच में क्लिक करें।
2. external invoiced amount का जोड़ लें, वह मेज़र जो Salesforce से नहीं, CSV फ़ाइल से आया है। ग्रुप छोड़ दें।
3. छोटा टाइटल लिखें और छोटा नंबर फ़ॉर्मेट चालू करें, ताकि लंबा आँकड़ा 1.2M जैसा बने।
4. conditional formatting में नियम जोड़ें: वैल्यू एक billion से नीचे हो, तो टेक्स्ट लाल करें।

नियम बैकग्राउंड या टेक्स्ट को रंग सकता है। टेक्स्ट शांत रहता है, और गहरे पेज पर आम तौर पर काफ़ी है।

लिमिट लिखते समय ज़ीरो जाँचें। एक billion में नौ होते हैं, और दस गुना छोटी लिमिट सब कुछ ठीक दिखाती है।
