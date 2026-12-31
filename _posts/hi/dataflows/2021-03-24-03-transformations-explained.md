---
title: डेटाफ़्लो transformations आसान भाषा में
description: 'हर डेटाफ़्लो नोड क्या करता है: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update, register और कब लगाएँ।'
lang: hi
section: dataflows
number: 3
slug: transformations-explained
nav: सारे transformations
icon: shapes
permalink: "/hi/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: Dataset builder
- at: 449
  label: sfdcDigest Salesforce ऑब्जेक्ट पढ़ता है
- at: 550
  label: Edgemart तैयार डेटासेट लोड करता है
- at: 570
  label: Append और augment
- at: 616
  label: फ़ील्ड कैलकुलेट करने के दो तरीके
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: append और augment में क्या फ़र्क है?
  a: 'append एक सोर्स की रो को दूसरे की रो के नीचे रखता है। augment एक लुकअप है: वह left सोर्स की रो रखता है और किसी key से right वाले के कॉलम जोड़ता है।'
- q: opportunity और account के augment में left सोर्स कौन सा है?
  a: Opportunities। left सोर्स तय करता है कि कौन सी रो रहेंगी, और account के फ़ील्ड right से लुकअप होते हैं।
- q: edgemart नोड कब चाहिए?
  a: जब डेटाफ़्लो को पहले से मौजूद डेटासेट पढ़ना हो, जैसे CSV फ़ाइल या किसी दूसरे डेटाफ़्लो से बना।
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: डेटा लेयर को समझें'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**डेटा पढ़ें**
- `sfdcDigest` किसी Salesforce ऑब्जेक्ट से फ़ील्ड पढ़ता है।
- `digest` बाहरी कनेक्शन से सिंक किया ऑब्जेक्ट पढ़ता है।
- `edgemart` पहले से मौजूद डेटासेट लोड करता है, जैसे CSV अपलोड।

**जोड़ें**
- `append` रो को एक के ऊपर एक रखता है।
- `augment` किसी key से अतिरिक्त कॉलम लुकअप करता है। डिटेल वाले रिकॉर्ड left में रखें, यानी opportunity left में और account right में।

**बदलें**
- `computeExpression` उसी रो की वैल्यू से फ़ील्ड बनाता है।
- `computeRelative` दूसरी रो से फ़ील्ड बनाता है, जैसे पिछली से।
- `dim2mea` डाइमेंशन को मेज़र बनाता है।
- `flatten` hierarchy को एक रो में लिखता है।
- `filter` कुछ रो रखता है, `sliceDataset` कॉलम हटाता या रखता है, और `update` लुकअप से वैल्यू बदलता है।

**सेव करें**
- `sfdcRegister` नतीजे को डेटासेट के रूप में लिखता है।

dataset builder एक shortcut है जो आपके लिए digest, augment और register नोड लिखता है। हाथ से बनाएँ, तो register नोड न भूलें। उसके बिना काम memory में होता है और फिर खो जाता है।
