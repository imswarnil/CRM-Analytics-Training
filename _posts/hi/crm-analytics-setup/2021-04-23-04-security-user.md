---
title: "Analytics Security User क्या करता है"
description: "Security User से रेसिपी प्रीव्यू चलते हैं। यह सिक्योरिटी प्रेडिकेट के लिए यूज़र फ़ील्ड पढ़ता है, जो तय करते हैं कि किसे कौन सी रो दिखे। इसे कभी डिलीट न करें।"
lang: hi
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Security User"
icon: lock
permalink: /hi/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "रेसिपी प्रीव्यू"
  - at: 265
    label: "रो-लेवल सिक्योरिटी प्रेडिकेट"
  - at: 294
    label: "कस्टम यूज़र फ़ील्ड का एक्सेस"
questions:
  - q: "सिक्योरिटी प्रेडिकेट क्या है?"
    a: "डेटासेट पर लगा फ़िल्टर, जो तय करता है कि किस यूज़र को कौन सी रो दिखे। जैसे, 'OwnerId' == \"$User.Id\" से लोगों को सिर्फ़ अपने रिकॉर्ड दिखते हैं।"
  - q: "Integration User और Security User में क्या फ़र्क है?"
    a: "Integration User, Salesforce का डेटा पढ़कर CRM Analytics में लाता है। Security User, सिक्योरिटी प्रेडिकेट के लिए User ऑब्जेक्ट के फ़ील्ड पढ़ता है।"
snippets:
  - title: "सिक्योरिटी प्रेडिकेट: सिर्फ़ मेरे अपने रिकॉर्ड दिखाएँ"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "सिक्योरिटी प्रेडिकेट: मेरे रिकॉर्ड, या मेरे रीजन के रिकॉर्ड"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: CRM Analytics में डेटा सिक्योरिटी"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Analytics Security User वह दूसरा खास यूज़र है जिसे Salesforce बनाता है। वीडियो में इसके दो काम बताए गए हैं।

पहला काम है रेसिपी प्रीव्यू। रेसिपी बनाते समय हर स्टेप पर सैंपल रो दिखती हैं, और Ziad बताते हैं कि उन्हें यही यूज़र पढ़ता है।

दूसरा काम ज़्यादा ज़रूरी है: रो-लेवल सिक्योरिटी। **सिक्योरिटी प्रेडिकेट** डेटासेट पर लगा फ़िल्टर है। वह डेटा के एक कॉलम की तुलना देखने वाले व्यक्ति के किसी फ़ील्ड से करता है। इसी वजह से दो लोग एक ही डैशबोर्ड खोलते हैं और एक को 1,000 रो दिखती हैं, दूसरे को 2,000।

यह तुलना करने के लिए CRM Analytics, Security User के ज़रिए User ऑब्जेक्ट पढ़ता है। स्टैंडर्ड यूज़र फ़ील्ड सीधे काम करते हैं। अगर आपका प्रेडिकेट कोई कस्टम फ़ील्ड इस्तेमाल करता है, जैसे यूज़र का रीजन, तो पहले Security User को उस फ़ील्ड का रीड एक्सेस दें।

इस यूज़र को कभी डिलीट न करें। शुरुआत के लिए "स्निपेट" टैब में दो प्रेडिकेट हैं। बाईं ओर डेटासेट का कॉलम है, दाईं ओर यूज़र का फ़ील्ड।
