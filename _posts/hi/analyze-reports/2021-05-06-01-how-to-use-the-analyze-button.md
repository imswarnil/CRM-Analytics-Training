---
title: 'Einstein Discovery for Reports: Analyze बटन कैसे इस्तेमाल करें'
nav: रिपोर्ट एनालाइज़ करें
description: Salesforce रिपोर्ट पर Analyze दबाएँ, देखें कि कौन सी वैल्यू उम्मीद से ज़्यादा या कम बार आती हैं, फिर इनसाइट को सर्च और फ़िल्टर करें।
lang: hi
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/hi/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: पहले इसका नाम क्या था
- at: 28
  label: Analyze बटन
- at: 42
  label: ऑकरेंस एनालिसिस
- at: 79
  label: किसी वैल्यू को सर्च करें
- at: 106
  label: सिर्फ़ नेगेटिव इनसाइट दिखाएँ
questions:
- q: रिपोर्ट पर Analyze बटन काम करे, इसके लिए पहले क्या चाहिए?
  a: CRM Analytics Plus लाइसेंस, "Can Run Einstein Discovery for Reports" परमिशन, और कम से कम 2 कॉलम व 50 रो वाली tabular या summary रिपोर्ट।
- q: क्या Einstein Discovery for Reports के लिए डेटासेट चाहिए?
  a: नहीं। यह रिपोर्ट की अपनी रो पर काम करता है, इसलिए पहले डेटा सिंक करने या रेसिपी बनाने की ज़रूरत नहीं।
- q: जिस रिपोर्ट को एनालाइज़ करते हैं, उसके साइज़ की क्या सीमाएँ हैं?
  a: ज़्यादा से ज़्यादा 50 कॉलम और 500,000 रो। ID वाले कॉलम और 100 से ज़्यादा अलग वैल्यू वाले कॉलम छोड़ दें।
links:
- title: 'Trailhead: रिपोर्ट की नई इनसाइट खोजें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
इनसाइट पाने के लिए डेटासेट ज़रूरी नहीं है। Einstein Discovery for Reports, जिसे पहले Einstein Data Insights कहते थे, साधारण Salesforce रिपोर्ट पर काम करता है।

1. रिपोर्ट खोलें और **Analyze** दबाएँ।
2. पहली बार यह अपने-आप ऑकरेंस एनालिसिस शुरू करता है।
3. पैनल में इनसाइट पढ़ें।

ऑकरेंस एनालिसिस रो गिनता है। वह बताता है कि कौन सी वैल्यू आपकी उम्मीद से ज़्यादा या कम बार आती हैं। उदाहरण में car accessories सबसे आम supplies group है। यह जीती हुई डील में और Mid-Atlantic रीजन में भी ज़्यादा मिलता है।

जो चाहिए उसे ढूँढने के लिए सर्च बॉक्स में कॉलम या वैल्यू लिखें, या पॉज़िटिव और नेगेटिव इनसाइट वाला फ़िल्टर इस्तेमाल करें। इस एनालिसिस में नेगेटिव का मतलब बुरा नहीं है। मतलब बस यह है कि वह वैल्यू बाकियों से कम बार आती है।

अगर बटन दिखाई नहीं देता, तो पहले लाइसेंस और परमिशन जाँचें। फिर रिपोर्ट का टाइप देखें: वह tabular या summary होनी चाहिए, कम से कम 50 रो के साथ।
