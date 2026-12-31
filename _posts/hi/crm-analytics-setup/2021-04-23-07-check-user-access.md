---
title: "यूज़र का CRM Analytics एक्सेस जाँचें"
description: "सेटअप में यूज़र खोलें और दो सूचियाँ देखें, परमिशन सेट लाइसेंस असाइनमेंट और परमिशन सेट असाइनमेंट। यूज़र के पास दोनों होने चाहिए।"
lang: hi
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "यूज़र का एक्सेस जाँचें"
icon: user-check
permalink: /hi/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "सेटअप में यूज़र खोलें"
  - at: 457
    label: "लाइसेंस जाँचें"
  - at: 487
    label: "परमिशन सेट जाँचें"
questions:
  - q: "यूज़र के पास लाइसेंस है पर डैशबोर्ड नहीं दिखता। आप क्या जाँचेंगे?"
    a: "पहले परमिशन सेट, फिर यह कि ऐप यूज़र के साथ शेयर है या नहीं, फिर डेटासेट का सिक्योरिटी प्रेडिकेट, जो सारी रो छिपा सकता है।"
  - q: "एक साथ 200 यूज़र को एक्सेस कैसे देंगे?"
    a: "परमिशन सेट खोलें, Manage Assignments चुनें और कई यूज़र एक साथ सेलेक्ट करें। बड़ी लिस्ट के लिए असाइनमेंट Data Loader से लोड करें।"
snippets:
  - title: "SOQL: इस यूज़र के पास कौन से लाइसेंस हैं?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: इस यूज़र के पास कौन से परमिशन सेट हैं?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
जब कोई कहे कि एनालिटिक्स उसके लिए काम नहीं कर रहा, तो उसके यूज़र रिकॉर्ड से शुरू करें।

1. सेटअप में Users खोलें और उस व्यक्ति के नाम पर क्लिक करें।
2. **Permission Set License Assignments** ढूँढें। वहाँ CRM Analytics Plus होना चाहिए। वीडियो वाले यूज़र के पास Sales Analytics लाइसेंस भी है, जो एक रेडीमेड ऐप के लिए है, पूरे प्रोडक्ट के लिए नहीं।
3. **Permission Set Assignments** ढूँढें। वहाँ एनालिटिक्स परमिशन वाला कम से कम एक सेट होना चाहिए।
4. किसी परमिशन सेट पर क्लिक करें, System Permissions खोलें और नीचे स्क्रोल करके देखें कि कौन सी एनालिटिक्स परमिशन टिक हैं। डिफ़ॉल्ट एडमिन सेट में ज़्यादातर चुनी हुई होती हैं।

सबसे आम वजह यह निकलती है कि लाइसेंस है पर परमिशन सेट नहीं। अकेला लाइसेंस काफ़ी नहीं है।

उल्टी दिक्कत भी देखें। डिफ़ॉल्ट एडमिन सेट असाइन करना आसान है और उससे बहुत ज़्यादा कंट्रोल मिलता है। अगर सिर्फ़ देखने वाले के पास वह है, तो उसकी जगह छोटा सेट दें। यूज़र बहुत हों तो "स्निपेट" टैब की क्वेरी क्लिक करने से तेज़ हैं।
