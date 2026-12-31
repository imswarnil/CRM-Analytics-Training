---
title: रेसिपी में forecast, cluster और pivot
nav: Forecast, cluster, pivot
description: फ़ॉर्मूलों से आगे, रेसिपी sentiment पहचान सकती, गायब वैल्यू भर सकती, मेज़र forecast, रो cluster और pivot कर सकती है। देखें हर एक किसलिए है।
lang: hi
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/hi/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: Sentiment और गायब वैल्यू
- at: 148
  label: time series से forecast
- at: 176
  label: मिलती रो को cluster करें
- at: 201
  label: Aggregate नोड में pivot
- at: 214
  label: और कहाँ पढ़ें
questions:
- q: Aggregate नोड में pivot क्या करता है?
  a: वह फ़ील्ड की वैल्यू को कॉलम बनाता है। जैसे हर रीजन को amount के जोड़ वाला अपना कॉलम मिलता है, और हर महीने की अब भी एक रो रहती है।
- q: cluster transformation किस काम आता है?
  a: वह आपके चुने कॉलम से मिलती रो को ग्रुप में रखता है और ग्रुप हर रो पर लिखता है। आम इस्तेमाल है ऐसे customer segment जो आपने पहले से तय नहीं किए।
links:
- title: 'Salesforce Blogger: तीन स्टेप में clustering'
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
कुछ transformation machine learning इस्तेमाल करते हैं और कोड नहीं चाहते।

- **Detect Sentiment** टेक्स्ट कॉलम पढ़ता है और उसे स्कोर देता है, या positive, negative या neutral लेबल देता है। यह सिर्फ़ English support करता है।
- **Predict Missing Values** जुड़े कॉलम देखकर टेक्स्ट कॉलम के खालीपन भरता है।
- **Time Series Forecasting** किसी मेज़र की आगे की वैल्यू जोड़ता है, जैसे अगली तिमाही की सेल्स। आपको तारीख़ चाहिए।
- **Cluster** मिलती रो को साथ रखता है और हर एक पर ग्रुप लिखता है। segment ढूँढने को लगाएँ।

**Pivot** अलग है। यह **Aggregate** नोड का एक विकल्प है, **Group Columns**, और वह फ़ील्ड की वैल्यू को कॉलम बनाता है। आप दो फ़ील्ड तक ले सकते हैं। कम वैल्यू वाले फ़ील्ड चुनें, क्योंकि हर वैल्यू कॉलम जोड़ती है।

वीडियो में आख़िरी तीन अभी pilot में हैं। सब Summer '21 में generally available हो गए, इसलिए अब Salesforce से माँगने की ज़रूरत नहीं।

predicted वैल्यू को साफ़ लेबल दें, क्योंकि forecast एक अंदाज़ा है।
