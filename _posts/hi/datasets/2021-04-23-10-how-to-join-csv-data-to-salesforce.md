---
title: रेसिपी में CSV डेटा को Salesforce डेटा से जोड़ें
nav: CSV डेटा डेटासेट में जोड़ें
description: अपलोड की CSV को नई रेसिपी में opportunity डेटासेट से जोड़ें, हर opportunity की एक रो रखें, और नतीजा नए डेटासेट में लिखें।
lang: hi
section: datasets
number: 10
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: "/hi/datasets/how-to-join-csv-data-to-salesforce/"
video: "-0mp2mUjyVI"
start: 2335.9
end: 2576.8
moments:
- at: 2335
  label: दो डेटासेट, एक लक्ष्य
- at: 2368
  label: नई रेसिपी या पुरानी
- at: 2413
  label: दोनों डेटासेट चुनें
- at: 2501
  label: Salesforce को left में रखें
- at: 2529
  label: output जोड़ें
questions:
- q: बाहर की फ़ाइल को Salesforce डेटा से कैसे जोड़ते हैं?
  a: फ़ाइल अपलोड या कनेक्ट करें, फिर रेसिपी में साझा key पर उसे Salesforce डेटा से join करें, Salesforce डेटा left में। नाम से ID ज़्यादा सुरक्षित key है।
- q: CSV join करने के बाद कुछ रो में बाहरी amount नहीं है। क्या जाँचेंगे?
  a: 'ऐसी key देखें जो हूबहू नहीं मिलतीं: अतिरिक्त space, अलग बड़े-छोटे अक्षर, बदले नाम या 15 और 18 अक्षर वाली ID। join से पहले रेसिपी में key साफ़ करें।'
---
आपके पास Salesforce की opportunity और CSV फ़ाइल के invoice amount हैं। एक छोटी रेसिपी उन्हें साथ लाती है।

1. रेसिपी बनाएँ और दोनों डेटासेट इनपुट में चुनें।
2. opportunity डेटासेट left में रखें, ताकि हर opportunity ठीक एक बार रहे।
3. दोनों में साझा फ़ील्ड पर लुकअप से CSV डेटा join करें।
4. Apply करें, output नोड जोड़ें और नए डेटासेट को साफ़ नाम दें।
5. सेव करें और चलाएँ।

नतीजे में Salesforce amount और बाहरी amount एक रो में हैं, तुलना के लिए तैयार।

हर बार नई रेसिपी ज़रूरी नहीं। मौजूदा रेसिपी CSV को एक और इनपुट के रूप में ले सकती है, और कम रेसिपी का मतलब कम शेड्यूल और कम मरम्मत।

दो आदतें यहाँ परेशानी से बचाती हैं। डेटासेट के नाम ऐसे रखें कि लोग उन्हें अलग पहचान सकें; लगभग एक जैसे लेबल हों तो गलत चुनना आसान है। और key जाँचें: नाम बदलते और दोहराते हैं, इसलिए दूसरे सिस्टम से Salesforce ID माँगें, अगर वह उसे रख सकता है।
