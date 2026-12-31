---
title: Salesforce ऑब्जेक्ट से ट्रेनिंग डेटासेट बनाएँ
nav: डेटासेट बनाएँ
description: 'छोटी रेसिपी से सिंक किए Salesforce ऑब्जेक्ट को ट्रेनिंग डेटासेट बनाएँ: एक इनपुट, ज़रूरी फ़ील्ड और एक आउटपुट। फिर जाँचें कि वह चला।'
lang: hi
section: stories
number: 3
slug: how-to-create-a-training-dataset
icon: database-zap
permalink: "/hi/stories/how-to-create-a-training-dataset/"
video: yys0c9zPyj4
start: 441.9
end: 707.2
moments:
- at: 441
  label: Analytics Studio में डेटासेट बनाएँ
- at: 463
  label: रेसिपी क्यों
- at: 532
  label: सिंक ऑब्जेक्ट चुनें
- at: 571
  label: फ़ील्ड चुनें
- at: 583
  label: और डेटा कहाँ जोड़ते
- at: 637
  label: आउटपुट जोड़ें और सेव करें
questions:
- q: रेसिपी में Salesforce ऑब्जेक्ट से कोई रो नहीं मिलती। पहले क्या जाँचेंगे?
  a: देखें कि ऑब्जेक्ट डेटा सिंक में है और सिंक चला है। connected object वाली रेसिपी live ऑब्जेक्ट नहीं, सिंक की कॉपी पढ़ती है।
- q: ट्रेनिंग डेटासेट को एक से ज़्यादा ऑब्जेक्ट कब चाहिए?
  a: जब नतीजे की वजहें कहीं और रखी हों। डील predict करने को account की industry, owner और activities की संख्या चाहिए हो सकती है, इसलिए आप उन्हें opportunity से join करते हैं।
---
पहले टेस्ट के लिए CSV ठीक थी। इस बार डेटा Salesforce ऑब्जेक्ट से आता है, क्योंकि प्रेडिक्शन बाद में उसी ऑब्जेक्ट पर लौटेगा।

1. डेटा सिंक चलाएँ, ताकि CRM Analytics के पास ऑब्जेक्ट की ताज़ा कॉपी हो।
2. Analytics Studio में **Create**, फिर **Dataset** चुनें, और नई रेसिपी शुरू करें।
3. connected objects से Daily Sales चुनें और ज़रूरी फ़ील्ड रखें। ID या record number मॉडल की मदद नहीं करता।
4. output नोड जोड़ें और डेटासेट को साफ़ नाम दें, जैसे महीने के साथ।
5. सेव करके रेसिपी चलाएँ। जॉब पूरा होने तक Data Manager में देखें।

इस रेसिपी में इनपुट और आउटपुट के बीच कोई स्टेप नहीं, क्योंकि उदाहरण आसान है। असली प्रोजेक्ट में काम बीच में ही होता है: accounts और users join करना, या उन हफ़्तों का flag जोड़ना जब promotion चला।

ऑब्जेक्ट गायब या खाली हो, तो पहले सिंक जाँचें।
