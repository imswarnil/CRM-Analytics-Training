---
title: 'पहले मॉडल के बाद: refresh, R कोड और अपने मॉडल'
nav: Refresh और export
description: डेटासेट बदलने पर क्या होता है, मॉडल का कोड R में कैसे ले जाएँ, और data scientist अपना मॉडल Salesforce में कैसे ला सकते हैं।
lang: hi
section: stories
number: 19
slug: what-to-do-after-the-first-model
icon: refresh-cw
permalink: "/hi/stories/what-to-do-after-the-first-model/"
video: N1Z7GYS16Ug
start: 2075.5
end: 2204.0
moments:
- at: 2075
  label: डेटासेट बदल गया है
- at: 2115
  label: जाने-पहचाने डेटा पर प्रैक्टिस
- at: 2141
  label: yes या no मॉडल कठिन हैं
- at: 2157
  label: R कोड कॉपी करें
- at: 2170
  label: अपना मॉडल लाएँ
questions:
- q: क्या Python में ट्रेन हुआ मॉडल Salesforce में इस्तेमाल हो सकता है?
  a: हाँ। TensorFlow या scikit-learn जैसे supported टूल से बना मॉडल Model Manager में अपलोड और deploy हो सकता है। पहले supported वर्ज़न जाँचें।
- q: डेटासेट को रोज़ नई रो मिलती हैं। क्या मॉडल उनसे खुद सीखता है?
  a: सिर्फ़ डेटासेट बदलने से नहीं। मॉडल दोबारा ट्रेन होने तक वही रखता है जो सीखा, आपसे या Model Manager के शेड्यूल वाले refresh से।
links:
- title: 'Trailhead: मॉडल deploy करें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
मॉडल उस दिन के डेटा की तस्वीर है जिस दिन आपने उसे ट्रेन किया। हफ़्ते बाद खोलें, तो एक मैसेज बता सकता है कि डेटासेट बदल गया है। refresh करें, और किसी भी नए वर्ज़न की तरह metrics मिलाएँ।

deploy किए मॉडल के लिए आप Model Manager में automatic refresh भी सेट कर सकते हैं।

data scientist के साथ काम करते हों, तो दो विकल्प काम के हैं:

- **मॉडल कोड कॉपी करें।** वीडियो की स्क्रीन R कोड देती है। साथी उसे कहीं और चलाकर नतीजा जाँच सकता है।
- **उनका मॉडल लें।** 2021 में यह beta था। आज आप TensorFlow या scikit-learn से बना मॉडल अपलोड करके अपने मॉडल की तरह deploy कर सकते हैं।

अगला सबसे अच्छा कदम प्रैक्टिस है। अपने काम का कोई डेटासेट लें और ज़्यादातर समय उन चार्ट पर लगाएँ जो समझाते हैं कि कोई ग्रुप बेहतर या बदतर क्यों है। आपका आउटकम yes या no हो, तो अतिरिक्त समय रखें, क्योंकि आपको threshold भी चुनना होगा।
