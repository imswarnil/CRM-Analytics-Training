---
title: "Analytics Security User क्या करता है"
description: "Security User से रेसिपी प्रीव्यू चलते हैं। यह सिक्योरिटी प्रेडिकेट के लिए यूज़र फ़ील्ड पढ़ता है, जो तय करते हैं कि किसे कौन सी रो दिखे। इसे कभी डिलीट न करें।"
lang: hi
section: crm-analytics-setup
number: 4
slug: security-user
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
---
