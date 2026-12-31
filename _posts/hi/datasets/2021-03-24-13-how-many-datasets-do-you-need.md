---
title: कितने base डेटासेट चाहिए?
nav: base डेटासेट प्लान करें
description: हर विषय के लिए एक base डेटासेट बनाएँ, जैसे opportunity, case या account। देखें कि सब के लिए एक डेटासेट रिकॉर्ड क्यों छोड़ देता है।
lang: hi
section: datasets
number: 13
slug: how-many-datasets-do-you-need
icon: layers
permalink: "/hi/datasets/how-many-datasets-do-you-need/"
video: y75FIZalPHU
start: 659.6
end: 868.2
moments:
- at: 659
  label: हर विषय के लिए एक डेटासेट
- at: 697
  label: builder से लेवल दिखाएँ
- at: 740
  label: चार ऑब्जेक्ट का उदाहरण
- at: 791
  label: बिना opportunity वाले accounts
- at: 833
  label: पाँचवें विषय के रूप में cases
questions:
- q: opportunity डेटासेट में account के फ़ील्ड पहले से हैं, तो account डेटासेट क्यों रखें?
  a: opportunity डेटासेट सिर्फ़ वे account जानता है जिनकी opportunity है। सारे account गिनने या बिना डील वाले ढूँढने को हर account की एक रो चाहिए।
- q: आपके ऑर्ग में products, opportunities, accounts, users और cases हैं। कितने base डेटासेट प्लान करेंगे?
  a: पाँच तक, लोग जिस विषय के बारे में पूछते हैं उसका एक। हर एक अपने parent से फ़ील्ड लाता है। सिर्फ़ वे बनाएँ जो किसी असली सवाल का जवाब दें।
---
पूरे ऑर्ग को एक डेटासेट में ठूँसने की कोशिश न करें। हर विषय का एक base डेटासेट बनाएँ, और हर एक को पहुँच वाले parent फ़ील्ड दें।

products, opportunities, accounts और users के साथ यह ऐसा हो सकता है:

- **Products**, opportunity, account और user के फ़ील्ड के साथ
- **Opportunities**, account और user के फ़ील्ड के साथ
- **Accounts**, अकेले या अपने owner के साथ
- **Users**

Cases पाँचवाँ होगा, account और owner के फ़ील्ड के साथ।

opportunity डेटासेट में accounts हैं, तो उन्हें अलग क्यों रखें? क्योंकि उस डेटासेट में सिर्फ़ कम से कम एक opportunity वाले account हैं। जिस दिन कोई सारे ग्राहक माँगे, उन समेत जिन्होंने कभी नहीं खरीदा, वह जवाब नहीं दे सकता।

डेटा मॉडल न जानते हों, तो dataset builder को नक्शे की तरह इस्तेमाल करें। वह जो relationships देता है वे parent हैं। जो ऑब्जेक्ट चाहिए वह न मिले, तो आपने बहुत ऊपर से शुरू किया।

इस स्टेज पर विषयों को जोड़ने की चिंता न करें। बाद में तय करें कि वह रेसिपी में हो या डैशबोर्ड पर।
