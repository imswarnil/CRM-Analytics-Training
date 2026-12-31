---
title: रेसिपी सेव करें, चलाएँ और शेड्यूल करें
nav: चलाएँ और शेड्यूल करें
description: output नोड और रन के बिना रेसिपी कुछ नहीं बनाती। आउटपुट जोड़ें, Save and Run करें, Monitor में देखें और शेड्यूल लगाएँ।
lang: hi
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/hi/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: output नोड जोड़ें
- at: 1625
  label: Save and Run
- at: 1637
  label: Monitor में जॉब देखें
- at: 1664
  label: रेसिपी मेन्यू से शेड्यूल करें
questions:
- q: Save और Save and Run में क्या फ़र्क है?
  a: Save सिर्फ़ स्टेप रखता है। Save and Run जॉब भी शुरू करता है, और वही जॉब डेटासेट बनाता या बदलता है।
- q: कल एक रेसिपी बदली गई पर डैशबोर्ड वैसा ही है। क्या जाँचेंगे?
  a: Monitor में देखें कि बदलाव के बाद रेसिपी चली और सफल हुई या नहीं। सेव की पर न चली रेसिपी पुराना डेटासेट वैसे ही रखती है।
links:
- title: 'Trailhead: अपना डेटा तैयार करें'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
अब तक के सारे स्टेप सिर्फ़ एक प्लान हैं। preview एक sample दिखाता है, और अभी कोई डेटासेट नहीं है।

1. आख़िरी नोड के बाद प्लस साइन दबाएँ और **Output** चुनें।
2. टाइप **Dataset** रहने दें और साफ़ नाम दें। Apply पर क्लिक करें।
3. **Save and Run** पर क्लिक करें और रेसिपी को नाम दें। अकेला **Save** आपका काम रखता है पर कुछ शुरू नहीं करता।
4. Data Manager में **Monitor** खोलें और देखें कि जॉब चल रहा है, पूरा हुआ या फ़ेल।
5. रेसिपी की लिस्ट में जाएँ, अपनी के बगल का मेन्यू खोलें और शेड्यूल लगाएँ।

सोचें कि उससे पहले क्या चलना चाहिए। अगर रेसिपी सिंक ऑब्जेक्ट पढ़ती है, तो उसे डेटा सिंक पूरा होने के बाद शुरू करें। अगर डेटासेट पढ़ती है, तो उस डेटासेट को बनाने वाले जॉब के बाद।

notification भी चालू करें, ताकि फ़ेल होने की खबर यूज़र से पहले आपको मिले। डेटासेट आख़िरी सफल रन का डेटा रखता है, और पुराना नंबर नए जैसा ही दिखता है।
