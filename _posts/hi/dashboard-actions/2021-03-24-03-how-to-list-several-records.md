---
title: कई रिकॉर्ड की लिस्ट दिखाने वाला डैशबोर्ड एक्शन
description: account name पर क्लिक करके उसकी कोई opportunity चुनें। Display fields रिकॉर्ड को अलग पहचान देते हैं। सेव करें, डैशबोर्ड रिफ़्रेश करें और दोनों केस टेस्ट करें।
lang: hi
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: कई रिकॉर्ड में से चुनें
icon: list
permalink: "/hi/dashboard-actions/how-to-list-several-records/"
video: vr5qqwdUbac
start: 282.7
end: 476.9
moments:
- at: 282
  label: अकाउंट से उसकी opportunity तक
- at: 312
  label: वही ID का नियम, ज़्यादा display fields
- at: 341
  label: सेव करें और रिफ़्रेश करें
- at: 356
  label: opportunity मेन्यू टेस्ट करें
- at: 402
  label: एक मैच या कई
questions:
- q: एक्शन में display fields किस काम आते हैं?
  a: जब एक वैल्यू कई रिकॉर्ड से मेल खाती है, तो यूज़र को चुनने के लिए लिस्ट मिलती है। Display fields उस लिस्ट के कॉलम हैं, इसलिए ऐसे चुनें जो रिकॉर्ड को अलग पहचान दें, जैसे name और owner।
- q: आपने एक्शन सेव किया पर डैशबोर्ड पर मेन्यू नहीं दिखता। क्या आज़माएँगे?
  a: डैशबोर्ड रीलोड करें, क्योंकि उसमें अभी पुरानी डेटासेट सेटिंग है। फिर जाँचें कि विजेट वही डेटासेट और फ़ील्ड इस्तेमाल करता है, और आप व्यू मोड में हैं।
---
ज़रूरी नहीं कि एक्शन वही रिकॉर्ड खोले जिस पर क्लिक हुआ। यहाँ account name पर क्लिक उस अकाउंट की **opportunities** तक ले जाता है।

1. **Configure Actions** में Account Name फ़ील्ड जोड़ें।
2. ऑब्जेक्ट में Opportunity और record ID में Opportunity ID चुनें। ID हमेशा उस ऑब्जेक्ट की होती है जिसे खोलना है, क्लिक किए गए फ़ील्ड की नहीं।
3. तीन display fields जोड़ें: account name, opportunity name और owner।
4. रिकॉर्ड खोलने और quick action की इजाज़त दें, फिर सेव करें।
5. डेटासेट बंद करें और डैशबोर्ड रिफ़्रेश करें, वरना बदलाव नहीं दिखेगा।

अब दोनों केस टेस्ट करें। एक opportunity वाला अकाउंट उसे सीधे खोलता है, बिना लिस्ट के। दो वाले अकाउंट पर आपके display fields वाली छोटी विंडो खुलती है, और यूज़र एक चुनता है।

अगर वहाँ सिर्फ़ account name दिखाएँगे, तो हर लाइन एक जैसी लगेगी और कोई चुन नहीं पाएगा।

यही मेन्यू quick action भी चलाता है, जैसे case बनाना।
