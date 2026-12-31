---
title: तारीख़ों को Last Year और Last 30 Days में ग्रुप करें
nav: तारीख़ें बकेट करें
description: रेसिपी में relative date बकेट से रो को Last Year या Last 30 Days लेबल दें, ताकि डैशबोर्ड को एक आसान toggle चाहिए। overlap वाली रेंज से बचें।
lang: hi
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/hi/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: date रेंज के लिए toggle
- at: 686
  label: Absolute या relative रेंज
- at: 699
  label: पिछले साल को लेबल दें
- at: 749
  label: रेंज overlap न करें
- at: 799
  label: 60 से 30 दिन पहले, पिछले 30 दिन
- at: 876
  label: बाकी तारीख़ें और null
questions:
- q: absolute और relative date बकेट में क्या फ़र्क है?
  a: absolute बकेट की शुरू और आख़िरी तारीख़ तय हैं। relative बकेट रेसिपी चलने के दिन से गिनी जाती है, इसलिए खुद आगे बढ़ती है।
- q: relative date बकेट वाला फ़ील्ड पिछले हफ़्ते सही था और आज गलत है। क्यों?
  a: लेबल रेसिपी चलने पर लिखे जाते हैं। रेसिपी चलना बंद हो गई हो, तो "Last 30 days" का मतलब अब भी आख़िरी रन से पहले के 30 दिन है।
links:
- title: 'Salesforce Blogger: रेसिपी में तारीख़ों को समझें'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
यूज़र को date रेंज के लिए toggle पसंद है। रेसिपी में हर रो को लेबल दें, और toggle को बस एक फ़ील्ड की वैल्यू दिखानी है।

close date चुनें, **Bucket** पर क्लिक करें और **Relative** चुनें। हर रेंज की शुरुआत और अंत रखें:

| Label (लेबल) | Unit (इकाई) | From (कब से) | To (कब तक) |
| --- | --- | --- | --- |
| Last year | Year | -1 | -1 |
| 60 to 30 days ago | Day | -60 | -30 |
| Last 30 days | Day | -29 | today |

एक फ़ील्ड में साल, तिमाही और दिन मिला सकते हैं। रेंज overlap नहीं होनी चाहिए, क्योंकि एक रो का एक ही लेबल हो सकता है। "Current year" और "Current quarter" एक फ़ील्ड में नहीं बैठते। उनके लिए दो फ़ील्ड बनाएँ। जनवरी की शुरुआत में "Last 30 days" पिछले साल तक भी पहुँचता है, इसलिए वह भी टेस्ट करें।

बाकी तारीख़ों और null को भी लेबल दें। रेसिपी को रोज़ शेड्यूल करें, वरना लेबल पुराने हो जाते हैं।
