---
title: पहली Einstein exercise से पहले डेटा सिंक एक बार चलाएँ
nav: डेटा सिंक एक बार चलाएँ
description: प्रैक्टिस ऑर्ग में Data Manager से डेटा सिंक एक बार चलाएँ, ताकि डेटासेट बनाने से पहले CRM Analytics में Daily Sales ऑब्जेक्ट का डेटा हो।
lang: hi
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/hi/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: प्रैक्टिस ऑर्ग के लिए एक स्टेप
- at: 104
  label: लॉग इन करें और Analytics Studio खोलें
- at: 123
  label: Data Manager खोलें
- at: 140
  label: Daily Sales ऑब्जेक्ट जाँचें
- at: 154
  label: अभी सिंक चलाएँ
questions:
- q: CRM Analytics में डेटा सिंक क्या करता है?
  a: वह Salesforce ऑब्जेक्ट से डेटा CRM Analytics में कॉपी करता है। फिर रेसिपी और डेटाफ़्लो उस सिंक की हुई कॉपी को इस्तेमाल कर सकते हैं।
- q: कोई ऑब्जेक्ट connection में है पर CRM Analytics में उसका डेटा नहीं है। क्या जाँचेंगे?
  a: जाँचें कि उसके लिए सिंक कभी चला है या नहीं। अगर नहीं, तो connection चलाएँ और जॉब पूरा होने तक रुकें।
---
नए प्रैक्टिस ऑर्ग में यह स्टेप ज़रूरी है। कस्टम ऑब्जेक्ट **Daily Sales** और उसके रिकॉर्ड पहले से मौजूद हैं, पर हो सकता है CRM Analytics ने उन्हें अभी कॉपी न किया हो।

1. अपने प्रैक्टिस ऑर्ग के यूज़र से login.salesforce.com पर लॉग इन करें।
2. Analytics Studio खोलें और **Data Manager** पर जाएँ।
3. connection देखें और Daily Sales ऑब्जेक्ट ढूँढें। जाँचें कि वह कभी चला है या नहीं।
4. अगर नहीं, तो अभी पूरा connection चलाएँ। वह उसके सारे ऑब्जेक्ट सिंक करता है।

इस exercise के लिए यह बस एक बार करना है, और तभी जब आपने इसे किसी पहले वाली exercise, जैसे डैशबोर्ड या डेटासेट, के लिए न चलाया हो। जब तक आप Salesforce में रिकॉर्ड देखें, सिंक बैकग्राउंड में चल सकता है।

अगर इसे छोड़ दें, तो डेटासेट बनाते समय ऑब्जेक्ट खाली दिख सकता है। 2021 के बाद स्क्रीन बदली हैं, इसलिए Data Manager में नाम थोड़े अलग हो सकते हैं।
