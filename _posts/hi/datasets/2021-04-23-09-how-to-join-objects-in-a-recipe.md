---
title: रेसिपी में ऑब्जेक्ट join करके डेटासेट सेव करें
nav: Join करें और आउटपुट सेव करें
description: रेसिपी में Opportunity को Account और User से जोड़ें, सुझाई गलत join key सुधारें, और डेटासेट बनाने वाला output नोड जोड़ें।
lang: hi
section: datasets
number: 9
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: "/hi/datasets/how-to-join-objects-in-a-recipe/"
video: "-0mp2mUjyVI"
start: 1883.9
end: 2336.2
moments:
- at: 1883
  label: Account को Opportunity पर खींचें
- at: 1922
  label: join टाइप चुनें
- at: 1951
  label: key और prefix जाँचें
- at: 2035
  label: User की गलत key ठीक करें
- at: 2090
  label: output नोड जोड़ें
- at: 2155
  label: सेव करें और चलाएँ
- at: 2273
  label: Builder और रेसिपी की तुलना
questions:
- q: रेसिपी बिना एरर के चलती है पर कोई डेटासेट नहीं बनता। क्या गायब है?
  a: output नोड। जब तक output नोड उसे डेटासेट या output connection में न लिखे, स्टेप सिर्फ़ रेसिपी के अंदर डेटा तैयार करते हैं।
- q: Opportunity को उसके owner से कौन सी key जोड़ती हैं?
  a: Opportunity पर OwnerId और User पर Id। इसे खुद जाँचें, क्योंकि preview में रो दिखने पर भी सुझाई key गलत हो सकती है।
- q: join के बाद फ़ील्ड को Account जैसा prefix क्यों मिलता है?
  a: दो ऑब्जेक्ट में अक्सर Id और Name जैसे एक ही नाम के फ़ील्ड होते हैं। prefix उन्हें अलग रखता है और बताता है कि फ़ील्ड कहाँ से आया।
---
Opportunity को base रखें, क्योंकि एक रो एक opportunity ही रहनी चाहिए।

1. कैनवस पर Opportunity और Account को साथ खींचें और उन्हें join करना चुनें। Opportunity left में होना चाहिए।
2. join टाइप **Lookup** रखें। वह बिना रो बढ़ाए account के फ़ील्ड जोड़ता है।
3. key जाँचें: left में `AccountId`, right में `Id`। Apply करें।
4. उसी तरह नतीजे में User जोड़ें, left में `OwnerId` के साथ।
5. **Output** नोड जोड़ें, डेटासेट को नाम दें, उसका ऐप चुनें और apply करें।
6. सेव करें और रेसिपी चलाएँ।

सुझाई key हर बार पढ़ें। वीडियो में रेसिपी opportunity की अपनी ID को user की ID से मिलाती है, जो कभी सही नहीं हो सकता। कुछ आपको इसे सेव करने से नहीं रोकता; owner के कॉलम बस खाली रह जाते।

right वाली तरफ़ के फ़ील्ड को prefix मिलता है, ताकि नाम न टकराएँ। preview में कॉलम छिपाना उसे नतीजे से हटाने से अलग है।

output नोड के बिना यह सारा काम रेसिपी के अंदर ही रहता है।
