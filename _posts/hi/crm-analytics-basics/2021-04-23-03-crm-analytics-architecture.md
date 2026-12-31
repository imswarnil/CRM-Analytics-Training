---
title: "CRM Analytics आर्किटेक्चर: डेटा का सफ़र"
description: "डेटा Salesforce ऑब्जेक्ट, कनेक्टर, CSV फ़ाइल या API से आता है, तैयार होता है और डेटासेट व डैशबोर्ड में जाता है। लाइव कनेक्शन में कॉपी ज़रूरी नहीं।"
lang: hi
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /hi/crm-analytics-basics/crm-analytics-architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "डेटा लाने के तरीके"
  - at: 581
    label: "लाइव और आउटपुट कनेक्शन"
  - at: 628
    label: "इससे आपका ऑर्ग धीमा क्यों नहीं होता"
questions:
  - q: "CRM Analytics में डेटा कैसे आता है?"
    a: "लोकल Salesforce कनेक्शन, दूसरे क्लाउड के कनेक्टर, CSV अपलोड या External Data API से, जिसे ETL टूल भी इस्तेमाल कर सकते हैं।"
  - q: "लाइव डेटासेट क्या है?"
    a: "लाइव डेटासेट Snowflake जैसे बाहरी सोर्स पर सीधे क्वेरी चलाता है और रो कॉपी नहीं करता। इसे तब इस्तेमाल करें जब डेटा कॉपी करने के लिए बहुत बड़ा हो या उसका ताज़ा होना ज़रूरी हो।"
---
