---
title: डेटाफ़्लो में default वैल्यू और fiscal month offset
description: sfdcDigest नोड पर गायब फ़ील्ड चुनें, तारीख़ों पर fiscal month offset सेट करें, और खाली डाइमेंशन वैल्यू की जगह N/A जैसा default लगाएँ।
lang: hi
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Default और fiscal offset
icon: calendar-cog
permalink: "/hi/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: गायब फ़ील्ड जोड़ें
- at: 1499
  label: fiscal month offset सेट करें
- at: 1521
  label: डाइमेंशन की default वैल्यू
- at: 1542
  label: Multi-value फ़ील्ड
questions:
- q: कंपनी का fiscal year अक्टूबर से शुरू होता है। क्या बदलेंगे?
  a: डेटाफ़्लो में date फ़ील्ड पर fiscal month offset 9 रखें। एक डेटासेट की सारी तारीख़ों पर वही offset लगाएँ, वरना fiscal फ़िल्टर गलत नतीजे दे सकते हैं।
- q: region से ग्रुप किए बार चार्ट में कुछ रो गायब हैं। वजह क्या हो सकती है?
  a: null region वाली रो। डाइमेंशन को N/A जैसी default वैल्यू दें, ताकि वे अपने ग्रुप के रूप में दिखें।
links:
- title: 'Trailhead: Salesforce डेटा को CRM Analytics में लाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
sfdcDigest नोड वह जगह है जहाँ आप Salesforce से पढ़े जाने वाले फ़ील्ड सेट करते हैं। उन्हें बदलने के लिए नोड पर क्लिक करें।

- **गायब फ़ील्ड:** फ़ील्ड लिस्ट खोलें, फ़ील्ड चुनें, और वह अगले नोड में चला जाता है।
- **Fiscal year:** कोई date फ़ील्ड खोलें और fiscal month offset रखें। यह जनवरी के बाद के महीनों की संख्या है, इसलिए अक्टूबर 9 है।
- **Default वैल्यू:** हर डाइमेंशन को "N/A" जैसा default दें। खाली वैल्यू आपके ग्रुप बिगाड़ सकती हैं, और बार चार्ट शायद यह न दिखाए कि वे मौजूद हैं।
- **Multi-value फ़ील्ड:** उसे multi-value मार्क करें और separator सेट करें।

digest नोड का बदलाव उसके नीचे के हर नोड तक पहुँचता है। डेटाफ़्लो update करें और चलाएँ, फिर डेटासेट में नई वैल्यू जाँचें।
