---
title: Dataset builder से डेटासेट कैसे बनाएँ
nav: Dataset builder का इस्तेमाल
description: 'dataset builder में account और owner की डिटेल वाला opportunity डेटासेट बनाएँ: डेटाफ़्लो चुनें, relationships जोड़ें और फ़ील्ड चुनें।'
lang: hi
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: "/hi/datasets/how-to-use-the-dataset-builder/"
video: "-0mp2mUjyVI"
start: 943.9
end: 1309.2
moments:
- at: 943
  label: Salesforce डेटा से शुरू करें
- at: 974
  label: डेटाफ़्लो चुनें
- at: 1044
  label: Opportunity से शुरुआत
- at: 1075
  label: Account और Owner जोड़ें
- at: 1113
  label: Account से शुरू करें तो क्या होता है
- at: 1192
  label: फ़ील्ड चुनें
questions:
- q: dataset builder इस्तेमाल करने के बाद उसके स्टेप कहाँ सेव होते हैं?
  a: शुरू में आपके चुने डेटाफ़्लो में, ऐसे नोड के रूप में जो हर ऑब्जेक्ट निकालते हैं, जुड़े फ़ील्ड augment करते हैं और डेटासेट register करते हैं।
- q: dataset builder में Account, Opportunity को relationship के रूप में क्यों नहीं देता?
  a: builder child से parent की ओर लुकअप पर चलता है। Opportunity, Account की ओर इशारा करता है, इसलिए Opportunity से Account जा सकते हैं, उल्टा नहीं।
---
पहले opportunity डेटासेट का रास्ता यह है:

1. **Create**, **Dataset**, फिर **Salesforce Data** चुनें।
2. उसे नाम दें और डेटाफ़्लो चुनें। प्रैक्टिस के लिए default ठीक है। असली ऑर्ग में वह लें जिसका शेड्यूल आप जानते हैं।
3. पहले ऑब्जेक्ट के रूप में **Opportunity** चुनें।
4. उसके नोड पर प्लस साइन से relationships खोलें और **Account** व **Owner** user join करें।
5. फ़ील्ड जोड़ने के लिए हर नोड पर फिर प्लस साइन दबाएँ: opportunity से amount, stage, तारीख़ें और नाम, account से नाम, type और industry, user से पूरा नाम और फ़ोटो।
6. **Next** चुनें, ऐप चुनें और डेटासेट बनाएँ।

builder ने join key Salesforce से पढ़ीं।

हर रो अब भी एक opportunity है, क्योंकि हर opportunity का एक account और एक owner होता है। यही Account से शुरू करके आज़माएँ, तो Opportunity लिस्ट में आता ही नहीं।

Next दबाने से पहले फ़ील्ड जाँचें। बाद में इस स्क्रीन पर लौट नहीं सकते; आगे के बदलाव डेटाफ़्लो में होते हैं।
